/** Next.js 启动钩子：在 Node 运行时尽早注入 globalThis.$client */
export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    await import('./lib/orpc.server')
  }
}
