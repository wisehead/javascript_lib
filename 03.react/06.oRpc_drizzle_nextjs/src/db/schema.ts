import { boolean, int, mysqlEnum, mysqlTable, timestamp, varchar } from 'drizzle-orm/mysql-core'

/** 表结构定义 —— 既是 DDL 的来源（drizzle-kit），也是 TS 类型的来源 */
export const todos = mysqlTable('todos', {
  id: int('id').autoincrement().primaryKey(),
  title: varchar('title', { length: 200 }).notNull(),
  priority: mysqlEnum('priority', ['low', 'medium', 'high']).notNull().default('medium'),
  done: boolean('done').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
})

// 从 schema 推导出的行类型：查询结果 / 插入参数
export type Todo = typeof todos.$inferSelect
export type NewTodo = typeof todos.$inferInsert
