import 'server-only'
import { createRouterClient } from '@orpc/server'
import { headers } from 'next/headers'
import { router } from '@/server/router'

/** 服务端客户端：不经过 HTTP，直接在进程内执行过程（仍会经过中间件与校验） */
globalThis.$client = createRouterClient(router, {
  context: async () => ({ headers: await headers() }),
})
