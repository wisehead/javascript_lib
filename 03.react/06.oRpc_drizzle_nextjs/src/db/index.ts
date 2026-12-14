import 'server-only'
import { drizzle } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from './schema'

// 开发模式下 HMR 会反复执行本模块，把连接池挂到 globalThis 上避免连接泄漏
const globalForDb = globalThis as unknown as { __mysqlPool?: mysql.Pool }

const pool =
  globalForDb.__mysqlPool ??
  mysql.createPool({ uri: process.env.DATABASE_URL!, charset: 'utf8mb4', connectionLimit: 5 })

if (process.env.NODE_ENV !== 'production') globalForDb.__mysqlPool = pool

export const db = drizzle(pool, { schema, mode: 'default' })
export type DB = typeof db
