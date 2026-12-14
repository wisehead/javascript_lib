import { onError, ORPCError } from '@orpc/server'
import { RPCHandler } from '@orpc/server/fetch'
import { router } from '@/server/router'

/** RPCHandler 把 Fetch Request 解码为过程调用，再把结果编码为 Response */
const handler = new RPCHandler(router, {
  interceptors: [
    onError((error) => {
      // 业务上预期的错误（.errors() 声明的、或参数校验失败）不打印堆栈
      if (error instanceof ORPCError && (error.defined || error.code === 'BAD_REQUEST')) return
      console.error('[oRPC error]', error)
    }),
  ],
})

async function handleRequest(request: Request) {
  const { response } = await handler.handle(request, {
    prefix: '/rpc',
    context: { headers: request.headers }, // ← InitialContext
  })
  return response ?? new Response('Not found', { status: 404 })
}

export const GET = handleRequest
export const POST = handleRequest
export const PUT = handleRequest
export const PATCH = handleRequest
export const DELETE = handleRequest
