import type { PropsWithChildren } from "react"
import { QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"
import { useNonce } from "@shopify/hydrogen-classic"

import { queryClient } from "./query-client"

type Props = PropsWithChildren

export default function ReactQueryProvider(props: Props) {
  const nonce = useNonce()
  return (
    <QueryClientProvider client={queryClient}>
      {props.children}
      {import.meta.env.DEV && (
        <ReactQueryDevtools
          initialIsOpen
          styleNonce={nonce}
        />
      )}
    </QueryClientProvider>
  )
}
