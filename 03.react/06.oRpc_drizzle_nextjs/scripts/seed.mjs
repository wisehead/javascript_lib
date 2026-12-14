// 清空并写入示例数据（走 mysql2 + utf8mb4，避免中文乱码）
import { config } from 'dotenv'
import mysql from 'mysql2/promise'

config({ path: '.env.local' })
if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('<password>')) {
  console.error('请先在 .env.local 中填写真实的 DATABASE_URL（当前为空或仍是 <password> 占位符）')
  process.exit(1)
}
const conn = await mysql.createConnection({ uri: process.env.DATABASE_URL, charset: 'utf8mb4' })
await conn.query('TRUNCATE TABLE todos')
await conn.query('INSERT INTO todos (title, priority, done) VALUES ?', [
  [
    ['阅读 oRPC 文档', 'high', 1],
    ['用 Drizzle 定义 schema', 'medium', 1],
    ['实现 todo 路由', 'high', 0],
    ['写架构说明文档', 'low', 0],
  ],
])
console.log('seeded 4 todos')
await conn.end()
