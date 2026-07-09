import type { ConsentConfig } from "@shopify/hydrogen"
import { useNonce } from "@shopify/hydrogen-classic"
import {
  Outlet,
  useRouteError,
  isRouteErrorResponse,
  Links,
  Meta,
  Scripts,
  ScrollRestoration,
  useRouteLoaderData,
} from "react-router"

import favicon from "~/assets/favicon.svg"
import { getShopAnalytics, HydrogenAnalyticsProvider } from "~/lib/analytics"
import ReactQueryProvider from "~/shared/provider/query"

import type { Route } from "./+types/root"

import tailwindCss from "./styles/tailwind.css?url"
import appStyles from "~/styles/app.css?url"
import resetStyles from "~/styles/reset.css?url"
import { layoutShouldRevalidate } from "~/lib/should-revalidate"

export type RootLoader = typeof loader

export const shouldRevalidate = layoutShouldRevalidate

export async function loader({ context }: Route.LoaderArgs) {
  const { storefront, env, customerAccount } = context
  const { i18n } = storefront
  const shop = await getShopAnalytics({ storefront, publicStorefrontId: env.PUBLIC_STOREFRONT_ID })

  const consent = {
    mode: "no-banner",
    publicStorefrontAccessToken: env.PUBLIC_STOREFRONT_API_TOKEN,
    ...i18n,
  } satisfies ConsentConfig

  const isLoggedIn = customerAccount.isLoggedIn()

  return {
    publicStoreDomain: env.PUBLIC_STORE_DOMAIN,
    shop,
    consent,
    isLoggedIn,
    i18n,
  }
}

export function links() {
  return [
    {
      rel: "preconnect",
      href: "https://cdn.shopify.com",
    },
    {
      rel: "preconnect",
      href: "https://shop.app",
    },
    { rel: "icon", type: "image/svg+xml", href: favicon },
  ]
}

export function Layout({ children }: { children?: React.ReactNode }) {
  const nonce = useNonce()

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <link rel="stylesheet" href={tailwindCss}></link>
        <link rel="stylesheet" href={resetStyles}></link>
        <link rel="stylesheet" href={appStyles}></link>
        <Meta />
        <Links />
        <script
          src="https://cdn.shopify.com/storefront/standard-actions.js"
          type="module"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  )
}

export default function App() {
  const data = useRouteLoaderData<RootLoader>("root")

  return (
    <ReactQueryProvider>
      {!data
        ? (<Outlet />)
        : (
            <HydrogenAnalyticsProvider
              shop={data.shop}
              consent={data.consent}
            >
              <Outlet />
            </HydrogenAnalyticsProvider>
          )}
    </ReactQueryProvider>
  )
}

export function ErrorBoundary() {
  const error = useRouteError()
  let errorMessage = "Unknown error"
  let errorStatus = 500

  if (isRouteErrorResponse(error)) {
    errorMessage = error?.data?.message ?? error.data
    errorStatus = error.status
  } else if (error instanceof Error) {
    errorMessage = error.message
  }

  return (
    <div className="route-error">
      <h1>Oops</h1>
      <h2>{errorStatus}</h2>
      {errorMessage && (
        <fieldset>
          <pre>{errorMessage}</pre>
        </fieldset>
      )}
    </div>
  )
}
