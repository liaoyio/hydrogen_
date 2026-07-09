import { index, route } from "@react-router/dev/routes"
import type { RouteConfig } from "@react-router/dev/routes"

export default [
  route("demo", "routes/demo/layout.tsx", [
    index("routes/demo/index.tsx"),
    route("api/todos", "routes/demo/api.todos.ts"),
    route("api/todos/:id", "routes/demo/api.todos.$id.ts"),
    route("client-loader", "routes/demo/client-loader.tsx"),
    route("server-loader", "routes/demo/server-loader.tsx"),
    route("use-query", "routes/demo/use-query.tsx"),
  ]),
] satisfies RouteConfig
