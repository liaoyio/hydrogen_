import { Link } from "react-router"

const examples = [
  {
    to: "/demo/client-loader",
    title: "clientLoader",
    summary: "clientLoader 预取同源 API → React Query 缓存 → useSuspenseQuery 渲染。",
    features: ["新增待办", "切换完成", "刷新后数据保留"],
  },
  {
    to: "/demo/server-loader",
    title: "服务端 loader",
    summary: "loader 直接读服务端内存，action 写入后自动重新加载。",
    features: ["SSR 首屏数据", "Form 新增", "Form 切换完成"],
  },
  {
    to: "/demo/use-query",
    title: "useQuery",
    summary: "无 loader，useQuery 自行请求同源 API，clientAction 变更后失效缓存。",
    features: ["新增 / 切换", "客户端过滤", "手动 refetch"],
  },
]

export default function DemoIndex() {
  return (
    <div className="demo-page">
      <h1>三种数据加载方式</h1>
      <p className="demo-lead">
        三个示例共用自建 API
        <code>/demo/api/todos</code>
        （服务端内存存储，真实读写）。
        浏览器不直连外部域名，规避 Hydrogen CSP 限制。
        三个页面操作同一份数据，可交叉验证。
      </p>
      <div className="demo-cards">
        {examples.map(example => (
          <article key={example.to} className="demo-card">
            <h2>{example.title}</h2>
            <p>{example.summary}</p>
            <ul>
              {example.features.map(feature => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <Link to={example.to} className="demo-button">
              打开示例
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
