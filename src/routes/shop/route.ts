import { index, layout, route } from "@react-router/dev/routes"
import type { RouteConfig } from "@react-router/dev/routes"

export default [
  layout("routes/shop/layout.tsx", [
    index("routes/shop/home.tsx"),
    route("about", "routes/shop/about.tsx"),
    route("products/:handle", "routes/shop/products.$handle.tsx"),
    route("collections", "routes/shop/collections._index.tsx"),
    route("collections/all", "routes/shop/collections.all.tsx"),
    route("collections/:handle", "routes/shop/collections.$handle.tsx"),
    route("cart", "routes/shop/cart.tsx"),
    route("cart/:lines", "routes/shop/cart.$lines.tsx"),
    route("search", "routes/shop/search.tsx"),
    route("blogs", "routes/shop/blogs._index.tsx"),
    route("blogs/:blogHandle", "routes/shop/blogs.$blogHandle._index.tsx"),
    route(
      "blogs/:blogHandle/:articleHandle",
      "routes/shop/blogs.$blogHandle.$articleHandle.tsx",
    ),
    route("pages/:handle", "routes/shop/pages.$handle.tsx"),
    route("policies", "routes/shop/policies._index.tsx"),
    route("policies/:handle", "routes/shop/policies.$handle.tsx"),
    route("discount/:code", "routes/shop/discount.$code.tsx"),
    route("account/login", "routes/shop/account_.login.tsx"),
    route("account/logout", "routes/shop/account_.logout.tsx"),
    route("account/authorize", "routes/shop/account_.authorize.tsx"),
    route("account", "routes/shop/account.tsx", [
      index("routes/shop/account._index.tsx"),
      route("addresses", "routes/shop/account.addresses.tsx"),
      route("orders", "routes/shop/account.orders._index.tsx"),
      route("orders/:id", "routes/shop/account.orders.$id.tsx"),
      route("profile", "routes/shop/account.profile.tsx"),
      route("*", "routes/shop/account.$.tsx"),
    ]),
  ]),
] satisfies RouteConfig
