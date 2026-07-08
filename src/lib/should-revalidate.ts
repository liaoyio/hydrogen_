import type { ShouldRevalidateFunction } from "react-router"

export const layoutShouldRevalidate: ShouldRevalidateFunction = ({ formMethod, currentUrl, nextUrl }) => {
  if (formMethod && formMethod !== "GET") {
    return true
  }
  if (currentUrl.toString() === nextUrl.toString()) {
    return true
  }
  return false
}
