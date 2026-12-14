import path from 'node:path'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // mysql2 是 Node 原生驱动，不参与打包，运行时直接 require
  serverExternalPackages: ['mysql2'],
  // 父目录也有 lockfile，显式指定项目根，避免解析到上层 node_modules
  turbopack: { root: path.resolve(__dirname) },
}

export default nextConfig
