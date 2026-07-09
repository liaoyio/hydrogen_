import { Link, NavLink, Outlet } from "react-router"

import demoStyles from "./styles.css?url"

const demos = [
  { to: "/demo/client-loader", label: "clientLoader" },
  { to: "/demo/server-loader", label: "服务端 loader" },
  { to: "/demo/use-query", label: "useQuery" },
]

export function links() {
  return [{ rel: "stylesheet", href: demoStyles }]
}

export default function DemoLayout() {
  return (
    <div className="demo-shell">
      <header className="demo-header">
        <Link to="/demo" className="demo-title">
          数据加载示例
        </Link>
        <nav className="demo-nav" aria-label="示例导航">
          {demos.map(demo => (
            <NavLink
              key={demo.to}
              to={demo.to}
              className={({ isActive }) => (isActive ? "active" : undefined)}
            >
              {demo.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="demo-main">
        <Outlet />
      </main>
    </div>
  )
}
