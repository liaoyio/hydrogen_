import type { Route } from "./+types/about"

export const meta: Route.MetaFunction = () => {
  return [{ title: "Hydrogen | About" }]
}

export default function About() {
  return (
    <div className="about">
      <h1>About</h1>
      <p>Welcome to our Hydrogen storefront.</p>
    </div>
  )
}
