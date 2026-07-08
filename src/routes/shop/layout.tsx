import { EMPTY_CART_DATA } from "@shopify/hydrogen"
import { Outlet, useLoaderData, useRouteLoaderData } from "react-router"
import { layoutShouldRevalidate } from "~/lib/should-revalidate"

import { PageLayout } from "~/components/PageLayout"
import { CartAnalyticsSync } from "~/lib/analytics"
import { CartProvider } from "~/lib/cart"
import { cartHandlers } from "~/lib/cart-handlers"
import { FOOTER_QUERY, HEADER_QUERY } from "~/lib/fragments"
import type { RootLoader } from "~/root"

import type { Route } from "./+types/layout"

type ShopCartData = Awaited<ReturnType<typeof cartHandlers.get>>["data"]["cart"]

export type ShopLayoutLoader = typeof loader

export async function loader({ context }: Route.LoaderArgs) {
  const { storefront } = context

  const deferredData = loadDeferredData(storefront)
  const criticalData = await loadCriticalData(storefront)

  return { ...deferredData, ...criticalData }
}

async function loadCriticalData(storefront: Route.LoaderArgs["context"]["storefront"]) {
  const [header, cart] = await Promise.all([
    storefront.query(HEADER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        headerMenuHandle: "main-menu",
      },
    }),
    cartHandlers
      .get({ storefrontClient: storefront })
      .then(({ data }) => data.cart)
      .catch((error: Error) => {
        console.error(error)
        return EMPTY_CART_DATA as ShopCartData
      }),
  ])

  return { cart, header }
}

function loadDeferredData(storefront: Route.LoaderArgs["context"]["storefront"]) {
  const footer = storefront
    .query(FOOTER_QUERY, {
      cache: storefront.CacheLong(),
      variables: {
        footerMenuHandle: "footer",
      },
    })
    .catch((error: Error) => {
      console.error(error)
      return null
    })

  return { footer }
}

export const shouldRevalidate = layoutShouldRevalidate

export default function ShopLayout() {
  const { header, footer, cart } = useLoaderData<typeof loader>()
  const rootData = useRouteLoaderData<RootLoader>("root")

  if (!rootData) {
    return <Outlet />
  }

  return (
    <CartProvider initialData={cart}>
      <CartAnalyticsSync />
      <PageLayout
        header={header}
        footer={footer}
        isLoggedIn={rootData.isLoggedIn}
        publicStoreDomain={rootData.publicStoreDomain}
      >
        <Outlet />
      </PageLayout>
    </CartProvider>
  )
}
