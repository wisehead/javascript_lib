import { os } from '@orpc/server'
import { db } from '@/db'

/**
 * 初始上下文：由 adapter 在每次调用时注入。
 *  - HTTP 调用：route.ts 里的 RPCHandler.handle(req, { context })
 *  - SSR 直调：orpc.server.ts 里的 createRouterClient(router, { context })
 */
export interface InitialContext {
  headers: Headers
}

export const base = os.$context<InitialContext>()

/** 日志中间件：打印每个过程的路径与耗时 */
const logger = base.middleware(async ({ next, path }) => {
  const start = performance.now()
  try {
    return await next()
  } finally {
    console.log(`[oRPC] ${path.join('.')} ${(performance.now() - start).toFixed(1)}ms`)
  }
})

/** DB 中间件：把 Drizzle 实例放进上下文，handler 里通过 context.db 使用 */
const withDb = base.middleware(async ({ next }) => next({ context: { db } }))

/** 公共过程构建器：所有业务过程都从这里派生 */
export const pub = base.use(logger).use(withDb)
