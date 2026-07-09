import { getSitemapIndex } from "@shopify/hydrogen-classic"
import type { Storefront } from "@shopify/hydrogen-classic"
import type { Route } from "./+types/index"

export async function loader({ request, context }: Route.LoaderArgs) {
  const storefront = context.storefront as unknown as Storefront

  const res = await getSitemapIndex({ storefront, request })
  res.headers.set("Cache-Control", `max-age=${60 * 60 * 24}`)

  return res
}
