import { Form, useLoaderData, useNavigation } from "react-router"

import { createTodo, listTodos, updateTodoCompleted } from "./lib/todos-store"
import type { Route } from "./+types/server-loader"

export async function loader() {
  const data = listTodos(20)
  return {
    ...data,
    loadedAt: new Date().toISOString(),
  }
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData()
  const intent = formData.get("intent")

  if (intent === "add") {
    const text = String(formData.get("text") ?? "").trim()
    if (text) {
      createTodo(text)
    }
  }

  if (intent === "toggle") {
    const id = String(formData.get("id") ?? "")
    const completed = formData.get("completed") === "true"
    if (id) {
      updateTodoCompleted(id, !completed)
    }
  }

  return null
}

export default function ServerLoaderDemo() {
  const { todos, loadedAt } = useLoaderData<typeof loader>()
  const navigation = useNavigation()
  const isSubmitting = navigation.state === "submitting"

  return (
    <div className="demo-page">
      <header className="demo-example-header">
        <h1>服务端 loader</h1>
        <p>
          <code>loader</code>
          {" "}
          直接读取服务端内存存储，SSR 首屏即有数据。
          <code>action</code>
          {" "}
          写入后自动重新执行 loader，列表即时更新。
        </p>
      </header>

      <p className="demo-meta">
        本次 loader 执行时间：
        {loadedAt}
      </p>

      <Form method="post" className="demo-form">
        <input type="hidden" name="intent" value="add" />
        <input name="text" placeholder="添加待办…" required disabled={isSubmitting} />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "提交中…" : "添加"}
        </button>
      </Form>

      <ul className="demo-list">
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? "done" : undefined}>
            <Form method="post" className="demo-inline-form">
              <input type="hidden" name="intent" value="toggle" />
              <input type="hidden" name="id" value={todo.id} />
              <input type="hidden" name="completed" value={String(todo.completed)} />
              <button type="submit" disabled={isSubmitting} aria-label="切换完成状态">
                {todo.completed ? "☑" : "☐"}
              </button>
            </Form>
            <span>{todo.text}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
