import { route } from "@react-router/dev/routes"
import type { RouteConfig } from "@react-router/dev/routes"

export default [
  route("robots.txt", "routes/seo/robots.tsx"),
  route("sitemap.xml", "routes/seo/sitemap/index.tsx"),
  route("sitemap/:type/:page.xml", "routes/seo/sitemap/$type.tsx"),
] satisfies RouteConfig
