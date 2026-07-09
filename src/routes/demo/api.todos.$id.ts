import { updateTodoCompleted } from "./lib/todos-store"
import type { Route } from "./+types/api.todos.$id"

export async function action({ request, params }: Route.ActionArgs) {
  const id = params.id
  if (!id) {
    throw new Response("Invalid todo id", { status: 400 })
  }

  if (request.method !== "PATCH") {
    throw new Response("Method Not Allowed", { status: 405 })
  }

  const body = await request.json() as { completed?: boolean }
  if (typeof body.completed !== "boolean") {
    throw new Response("completed is required", { status: 400 })
  }

  return updateTodoCompleted(id, body.completed)
}
