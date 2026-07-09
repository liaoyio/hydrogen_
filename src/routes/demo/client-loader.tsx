import { queryOptions, useSuspenseQuery } from "@tanstack/react-query"
import { Form } from "react-router"

import { queryClient } from "~/shared/provider/query-client"
import type { Todo } from "./lib/todos-store"
import { addTodoClient, fetchTodosClient, toggleTodoClient } from "./lib/todos-client"
import type { Route } from "./+types/client-loader"

const todosQuery = (limit = 20) =>
  queryOptions({
    queryKey: ["demo", "todos", limit],
    queryFn: async () => {
      const data = await fetchTodosClient(limit)
      return data.todos
    },
  })

export async function clientLoader() {
  await queryClient.ensureQueryData(todosQuery())
  return null
}

export async function clientAction({ request }: Route.ClientActionArgs) {
  const formData = await request.formData()
  const intent = formData.get("intent")

  if (intent === "add") {
    const text = String(formData.get("text") ?? "").trim()
    if (text) {
      await addTodoClient(text)
    }
  }

  if (intent === "toggle") {
    const id = String(formData.get("id") ?? "")
    const completed = formData.get("completed") === "true"
    if (id) {
      await toggleTodoClient(id, !completed)
    }
  }

  await queryClient.invalidateQueries({ queryKey: ["demo", "todos"] })
  return null
}

export function HydrateFallback() {
  return <p className="demo-muted">正在加载待办…</p>
}

export default function ClientLoaderDemo() {
  return <ClientTodoPanel />
}

function ClientTodoPanel() {
  const { data: todos } = useSuspenseQuery(todosQuery())

  return (
    <div className="demo-page">
      <header className="demo-example-header">
        <h1>clientLoader</h1>
        <p>
          <code>clientLoader</code>
          {" "}
          预取同源 API
          <code>/demo/api/todos</code>
          {" "}
          到 React Query；
          <code>useSuspenseQuery</code>
          {" "}
          读缓存。新增 / 切换会真实写入服务端内存。
        </p>
      </header>

      <Form method="post" className="demo-form">
        <input type="hidden" name="intent" value="add" />
        <input name="text" placeholder="添加待办…" required />
        <button type="submit">添加</button>
      </Form>

      <TodoList todos={todos} />
    </div>
  )
}

function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return <p className="demo-muted">暂无待办。</p>
  }

  return (
    <ul className="demo-list">
      {todos.map(todo => (
        <li key={todo.id} className={todo.completed ? "done" : undefined}>
          <Form method="post" className="demo-inline-form">
            <input type="hidden" name="intent" value="toggle" />
            <input type="hidden" name="id" value={todo.id} />
            <input type="hidden" name="completed" value={String(todo.completed)} />
            <button type="submit" aria-label="切换完成状态">
              {todo.completed ? "☑" : "☐"}
            </button>
          </Form>
          <span>{todo.text}</span>
        </li>
      ))}
    </ul>
  )
}
