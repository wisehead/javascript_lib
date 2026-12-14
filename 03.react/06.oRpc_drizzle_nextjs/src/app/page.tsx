import { dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { client, orpc } from '@/lib/orpc'
import { makeQueryClient } from '@/lib/query-client'
import { TodoApp } from './todo-app'

export const dynamic = 'force-dynamic' // 每次请求都读最新数据

/** Server Component：在服务端预取数据，再把缓存“脱水”交给客户端 */
export default async function Page() {
  const queryClient = makeQueryClient()

  // ① 预取列表与统计 —— 走 globalThis.$client，进程内直调，不发 HTTP
  await Promise.all([
    queryClient.prefetchQuery(orpc.todo.list.queryOptions({ input: { filter: 'all' } })),
    queryClient.prefetchQuery(orpc.todo.stats.queryOptions()),
  ])

  // ② 也可以像普通函数一样直接调用
  const stats = await client.todo.stats()

  return (
    <main className="container">
      <header>
        <h1>oRPC · Drizzle · Next.js</h1>
        <p className="sub">
          端到端类型安全的 Todo 示例 · SSR 首屏时共有 <b>{stats.total}</b> 条记录
        </p>
      </header>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <TodoApp />
      </HydrationBoundary>
    </main>
  )
}
