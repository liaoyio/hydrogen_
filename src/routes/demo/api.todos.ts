import { createTodo, listTodos } from "./lib/todos-store"
import type { Route } from "./+types/api.todos"

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url)
  const limit = Number(url.searchParams.get("limit") ?? "0")
  return listTodos(Number.isFinite(limit) && limit > 0 ? limit : undefined)
}

export async function action({ request }: Route.ActionArgs) {
  if (request.method !== "POST") {
    throw new Response("Method Not Allowed", { status: 405 })
  }

  const body = await request.json() as { text?: string }
  const text = String(body.text ?? "").trim()
  if (!text) {
    throw new Response("text is required", { status: 400 })
  }

  return createTodo(text)
}
