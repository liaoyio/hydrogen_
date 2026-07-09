import { useQuery, useQueryClient } from "@tanstack/react-query"
import { Form } from "react-router"
import { useState } from "react"

import { queryClient } from "~/shared/provider/query-client"
import type { Todo } from "./lib/todos-store"
import { addTodoClient, fetchTodosClient, toggleTodoClient } from "./lib/todos-client"
import type { Route } from "./+types/use-query"

async function loadTodos() {
  const response = await fetchTodosClient()
  return response.todos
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

  await queryClient.invalidateQueries({ queryKey: ["demo", "todos", "use-query"] })
  return null
}

export default function UseQueryDemo() {
  return <TodoPanel />
}

function TodoPanel() {
  const [query, setQuery] = useState("")
  const queryClient = useQueryClient()
  const { data, error, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ["demo", "todos", "use-query"],
    queryFn: loadTodos,
  })

  const todos = data?.filter(todo =>
    todo.text.toLowerCase().includes(query.trim().toLowerCase()),
  ) ?? []

  return (
    <div className="demo-page">
      <header className="demo-example-header">
        <h1>useQuery</h1>
        <p>
          没有 loader。组件挂载后由
          <code>useQuery</code>
          {" "}
          fetch 同源 API
          <code>/demo/api/todos</code>
          ，变更后
          <code>invalidateQueries</code>
          {" "}
          触发重新请求。
        </p>
      </header>

      <Form method="post" className="demo-form">
        <input type="hidden" name="intent" value="add" />
        <input name="text" placeholder="添加待办…" required disabled={isLoading} />
        <button type="submit" disabled={isLoading}>添加</button>
      </Form>

      <div className="demo-toolbar">
        <input
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="按内容过滤（纯客户端）…"
          disabled={isLoading}
        />
        <button type="button" onClick={() => refetch()} disabled={isFetching}>
          {isFetching ? "刷新中…" : "重新请求"}
        </button>
        <button
          type="button"
          onClick={() => queryClient.invalidateQueries({ queryKey: ["demo", "todos", "use-query"] })}
          disabled={isFetching}
        >
          失效缓存
        </button>
      </div>

      {isLoading && <p className="demo-status">加载中…</p>}
      {isError && (
        <p className="demo-status error">
          加载失败：
          {error instanceof Error ? error.message : "未知错误"}
        </p>
      )}

      {!isLoading && !isError && (
        <TodoList todos={todos} />
      )}
    </div>
  )
}

function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return <p className="demo-muted">没有匹配的待办。</p>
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
