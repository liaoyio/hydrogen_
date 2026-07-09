import type { Todo, TodosResponse } from "./todos-store"

async function request<T>(input: string, init?: RequestInit) {
  const response = await fetch(input, init)
  if (!response.ok) {
    throw new Error(`请求失败：${response.status}`)
  }
  return response.json() as Promise<T>
}

/** 浏览器通过同源 API 请求，绕过 Hydrogen CSP 对外部域名的限制 */
export function fetchTodosClient(limit?: number) {
  const query = limit ? `?limit=${limit}` : ""
  return request<TodosResponse>(`/demo/api/todos${query}`)
}

export function addTodoClient(text: string) {
  return request<Todo>("/demo/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  })
}

export function toggleTodoClient(id: string, completed: boolean) {
  return request<Todo>(`/demo/api/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ completed }),
  })
}
