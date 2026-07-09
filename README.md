# Hydrogen Headless 

基于 [Shopify Hydrogen](https://shopify.dev/custom-storefronts/hydrogen) 的无头电商脚手架，使用 [React Router](https://reactrouter.com/) 作为路由框架，可部署至 [Oxygen](https://shopify.dev/docs/custom-storefronts/oxygen) 托管平台。

## 环境要求

- Node.js `^22` 或 `^24`
- 包管理器：推荐 [pnpm](https://pnpm.io/)
- Shopify 后台已启用 **Hydrogen 销售渠道**

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 链接 Shopify 店铺

首次使用需将本地项目关联到 Shopify 后台的 Hydrogen Storefront：

```bash
# 登录 Shopify 账号（首次需要）
npx shopify hydrogen login

# 查看店铺下已有的 Hydrogen storefront（可选）
npx shopify hydrogen list

# 链接本地项目（交互式选择店铺 / 新建 storefront）
npx shopify hydrogen link
```

### 3. 拉取环境变量

链接成功后，从远程 storefront 同步环境变量到本地 `.env`：

```bash
# 拉取默认环境变量
npx shopify hydrogen env pull

# 查看远程环境列表
npx shopify hydrogen env list

# 拉取指定环境
npx shopify hydrogen env pull --env <环境 handle>
```

> `SESSION_SECRET` 需手动设置，建议使用 32 位以上随机字符串：
>
> ```bash
> openssl rand -hex 32
> ```

### 4. 启动开发服务器

```bash
pnpm dev
```

浏览器访问 [http://localhost:3000](http://localhost:3000)。

## 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动本地开发服务器（`shopify hydrogen dev`） |
| `pnpm build` | 构建生产版本 |
| `pnpm preview` | 本地预览生产构建 |
| `pnpm typecheck` | TypeScript 类型检查 |
| `pnpm lint` | ESLint 代码检查 |
| `pnpm lint:fix` | 自动修复 ESLint 问题 |
| `npx shopify hydrogen login` | 登录 Shopify 账号 |
| `npx shopify hydrogen link` | 链接本地项目到 Hydrogen storefront |
| `npx shopify hydrogen unlink` | 解除项目链接 |
| `npx shopify hydrogen env pull` | 从远程拉取环境变量到 `.env` |
| `npx shopify hydrogen env push` | 将本地 `.env` 推送到远程 |
| `npx shopify hydrogen env list` | 查看远程环境列表 |
| `npx shopify hydrogen deploy` | 构建并部署到 Oxygen |
| `npx shopify hydrogen codegen` | 为 Storefront API 查询生成类型 |

## 环境变量说明

| 变量名 | 说明 | 获取方式 |
|--------|------|----------|
| `SESSION_SECRET` | 客户会话 Cookie 签名密钥（32+ 字符） | 手动生成 |
| `PUBLIC_STORE_DOMAIN` | 店铺域名，如 `xxx.myshopify.com` | `env pull` |
| `PUBLIC_STOREFRONT_ID` | Storefront API ID | `env pull` |
| `PUBLIC_STOREFRONT_API_TOKEN` | Storefront API 公开令牌（客户端可用） | `env pull` |
| `PRIVATE_STOREFRONT_API_TOKEN` | Storefront API 私有令牌（仅服务端） | `env pull` |
| `PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID` | Customer Account API 客户端 ID | `env pull` |
| `PUBLIC_CUSTOMER_ACCOUNT_API_URL` | Customer Account API 地址 | `env pull` |
| `PUBLIC_CHECKOUT_DOMAIN` | Checkout 结算页域名 | `env pull` |
| `SHOP_ID` | Shopify 店铺数字 ID | `env pull` |

完整类型定义见 [`env.d.ts`](./env.d.ts)。

## 生产部署

```bash
# 构建
pnpm build

# 部署到 Oxygen（交互式选择环境）
npx shopify hydrogen deploy
```

## 客户账户（/account）

如需启用客户登录、订单查询等 `/account` 功能，请按官方文档配置本地开发域名：

<https://shopify.dev/docs/custom-storefronts/building-with-the-customer-account-api/hydrogen#step-1-set-up-a-public-domain-for-local-development>

## 技术栈

- [React Router](https://reactrouter.com/)
- [Hydrogen](https://shopify.dev/custom-storefronts/hydrogen)
- [Oxygen](https://shopify.dev/docs/custom-storefronts/oxygen)
- [Vite](https://vite.dev/)
- [Shopify CLI](https://shopify.dev/docs/api/shopify-cli)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## 相关文档

- [Hydrogen 官方文档](https://shopify.dev/custom-storefronts/hydrogen)
- [React Router 文档](https://reactrouter.com/start/framework/routing)
- [Customer Account API](https://shopify.dev/docs/custom-storefronts/building-with-the-customer-account-api/hydrogen)
