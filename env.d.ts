/// <reference types="vite/client" />
/// <reference types="react-router" />
/// <reference types="@shopify/oxygen-workers-types" />

// Enhance TypeScript's built-in typings.
import "@total-typescript/ts-reset";
import type { StorefrontRequestContext } from "@shopify/hydrogen";
import type { CustomerAccount } from "@shopify/hydrogen-classic";

import type { AppSession } from "./src/lib/session";
import type { StorefrontClient } from "./src/lib/storefront-client";

type HydrogenRouterContext = {
  storefront: StorefrontClient;
  storefrontRequestContext: StorefrontRequestContext;
  customerAccount: CustomerAccount;
  env: Env;
  session: AppSession;
  waitUntil: ExecutionContext["waitUntil"];
};

declare module "react-router" {
  interface AppLoadContext extends HydrogenRouterContext {}
  interface RouterContextProvider extends HydrogenRouterContext {}
}

declare global {
  interface Env {
    /** 32+ 随机字符，例如`openssl rand -hex 32`。用于签署客户会话 cookie。 */
    SESSION_SECRET: string;
    /** Storefront API 公共访问令牌 */
    PUBLIC_STOREFRONT_API_TOKEN: string;
    /** Storefront API 私有访问令牌 */
    PRIVATE_STOREFRONT_API_TOKEN: string;
    /** 商店域名 */
    PUBLIC_STORE_DOMAIN: string;
    /** Storefront API ID */
    PUBLIC_STOREFRONT_ID: string;
    /** 客户账户 API 客户端 ID */
    PUBLIC_CUSTOMER_ACCOUNT_API_CLIENT_ID: string;
    /** 客户账户 API URL */
    PUBLIC_CUSTOMER_ACCOUNT_API_URL: string;
    /** Shopify结算页域名 */
    PUBLIC_CHECKOUT_DOMAIN: string;
    /** Shopify 店铺 ID */
    SHOP_ID: string;
  }
}
