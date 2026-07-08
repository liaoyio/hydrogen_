import { route } from "@react-router/dev/routes"
import type { RouteConfig } from "@react-router/dev/routes"

export default [
  route("*", "routes/fallback/cache-all.tsx")
] satisfies RouteConfig
