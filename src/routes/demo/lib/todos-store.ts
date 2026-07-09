export type Todo = {
  id: string
  text: string
  completed: boolean
  createdAt: string
}

export type TodosResponse = {
  todos: Todo[]
  total: number
}

const todos: Todo[] = [
  {
    id: "seed-1",
    text: "自建 API：新增后会出现在列表顶部",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "seed-2",
    text: "点击复选框可切换完成状态，刷新页面仍然保留",
    completed: true,
    createdAt: new Date().toISOString(),
  },
]

export function listTodos(limit?: number): TodosResponse {
  const sorted = [...todos].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
  const slice = limit && limit > 0 ? sorted.slice(0, limit) : sorted
  return { todos: slice, total: todos.length }
}

export function createTodo(text: string): Todo {
  const todo: Todo = {
    id: crypto.randomUUID(),
    text,
    completed: false,
    createdAt: new Date().toISOString(),
  }
  todos.unshift(todo)
  return todo
}

export function updateTodoCompleted(id: string, completed: boolean): Todo {
  const index = todos.findIndex(todo => todo.id === id)
  if (index === -1) {
    throw new Response("Todo not found", { status: 404 })
  }
  todos[index] = { ...todos[index], completed }
  return todos[index]
}
