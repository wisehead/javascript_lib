import { createORPCClient } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { RouterClient } from '@orpc/server'
import { createTanstackQueryUtils } from '@orpc/tanstack-query'
import type { AppRouter } from '@/server/router'

declare global {
  // 服务端由 orpc.server.ts 注入的“直调客户端”
  var $client: RouterClient<AppRouter> | undefined
}

/** 浏览器端：通过 HTTP 调用 /rpc */
const link = new RPCLink({
  url: () => {
    if (typeof window === 'undefined') {
      throw new Error('RPCLink 不应在服务端使用（请确认已导入 orpc.server.ts）')
    }
    return `${window.location.origin}/rpc`
  },
})

/**
 * 同构客户端：
 *  - 服务端（SSR / RSC）：globalThis.$client 存在 → 进程内直接调用 router，零网络开销
 *  - 浏览器：走 RPCLink → fetch('/rpc/...')
 */
export const client: RouterClient<AppRouter> = globalThis.$client ?? createORPCClient(link)

/** TanStack Query 工具：orpc.todo.list.queryOptions(...) / mutationOptions(...) / key() */
export const orpc = createTanstackQueryUtils(client)
