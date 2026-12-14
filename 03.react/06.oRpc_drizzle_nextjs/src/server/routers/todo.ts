import { desc, eq, sql, type SQL } from 'drizzle-orm'
import { z } from 'zod'
import { todos } from '@/db/schema'
import { pub } from '../orpc'

const Priority = z.enum(['low', 'medium', 'high'])
const Filter = z.enum(['all', 'active', 'done'])

/** 带类型化错误的过程构建器：客户端可用 isDefinedError 精确识别 */
const withNotFound = pub.errors({
  NOT_FOUND: { message: 'Todo 不存在', data: z.object({ id: z.number() }) },
})

/** todo.list —— 查询列表，支持过滤 */
export const list = pub
  .input(z.object({ filter: Filter.default('all') }))
  .handler(async ({ input, context }) => {
    const where: SQL | undefined =
      input.filter === 'all' ? undefined : eq(todos.done, input.filter === 'done')
    return context.db.select().from(todos).where(where).orderBy(desc(todos.id))
  })

/** todo.create —— 新增 */
export const create = pub
  .input(
    z.object({
      title: z.string().trim().min(1, '标题不能为空').max(200),
      priority: Priority.default('medium'),
    }),
  )
  .handler(async ({ input, context }) => {
    // MySQL 不支持 RETURNING，Drizzle 提供 $returningId() 拿自增主键
    const [{ id }] = await context.db.insert(todos).values(input).$returningId()
    const [row] = await context.db.select().from(todos).where(eq(todos.id, id))
    return row
  })

/** todo.toggle —— 切换完成状态 */
export const toggle = withNotFound
  .input(z.object({ id: z.number().int().positive() }))
  .handler(async ({ input, context, errors }) => {
    const [res] = await context.db
      .update(todos)
      .set({ done: sql`NOT ${todos.done}` })
      .where(eq(todos.id, input.id))
    if (res.affectedRows === 0) throw errors.NOT_FOUND({ data: { id: input.id } })
    const [row] = await context.db.select().from(todos).where(eq(todos.id, input.id))
    return row
  })

/** todo.remove —— 删除 */
export const remove = withNotFound
  .input(z.object({ id: z.number().int().positive() }))
  .handler(async ({ input, context, errors }) => {
    const [res] = await context.db.delete(todos).where(eq(todos.id, input.id))
    if (res.affectedRows === 0) throw errors.NOT_FOUND({ data: { id: input.id } })
    return { id: input.id }
  })

/** todo.clearDone —— 批量删除已完成 */
export const clearDone = pub.handler(async ({ context }) => {
  const [res] = await context.db.delete(todos).where(eq(todos.done, true))
  return { deleted: res.affectedRows }
})

/** todo.stats —— 聚合统计（演示 Drizzle 的 sql 模板 + mapWith） */
export const stats = pub.handler(async ({ context }) => {
  const [row] = await context.db
    .select({
      total: sql<number>`count(*)`.mapWith(Number),
      done: sql<number>`coalesce(sum(${todos.done}), 0)`.mapWith(Number),
      high: sql<number>`coalesce(sum(${todos.priority} = 'high' and ${todos.done} = 0), 0)`.mapWith(Number),
    })
    .from(todos)
  return { ...row, active: row.total - row.done }
})

export const todoRouter = { list, create, toggle, remove, clearDone, stats }
