// 若数据库不存在则创建（drizzle-kit 只管表，不负责建库）
import { config } from 'dotenv'
import mysql from 'mysql2/promise'

config({ path: '.env.local' })
if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('<password>')) {
  console.error('请先在 .env.local 中填写真实的 DATABASE_URL（当前为空或仍是 <password> 占位符）')
  process.exit(1)
}
const url = new URL(process.env.DATABASE_URL)
const dbName = url.pathname.slice(1)
url.pathname = '/'

const conn = await mysql.createConnection(url.toString())
await conn.query(
  `CREATE DATABASE IF NOT EXISTS \`${dbName}\` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
)
console.log(`database "${dbName}" is ready`)
await conn.end()
