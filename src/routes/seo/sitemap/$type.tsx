import { getSitemap } from "@shopify/hydrogen-classic"
import type { Storefront } from "@shopify/hydrogen-classic"
import type { Route } from "./+types/$type"

export async function loader({ request, params, context }: Route.LoaderArgs) {
  const storefront = context.storefront as unknown as Storefront
  const res = await getSitemap({
    storefront,
    request,
    params,
    locales: ["EN-US"],
    getLink: ({ type, baseUrl, handle }) => `${baseUrl}/${type}/${handle}`,
  })

  res.headers.set("Cache-Control", `max-age=${60 * 60 * 24}`)
  return res
}
