import type { RouteConfig } from "@react-router/dev/routes"

import seoRoutes from "./routes/seo/route"
import shopRoutes from "./routes/shop/route"
import demoRoutes from "./routes/demo/route"
import fallbackRoutes from "./routes/fallback/route"

export default [
  ...shopRoutes,
  ...seoRoutes,
  ...demoRoutes,
  ...fallbackRoutes
] satisfies RouteConfig
