# Next.js + oRPC + Drizzle Demo

端到端类型安全的 Todo 示例。架构图、流程与代码解读见 [docs/index.html](docs/index.html)。

```bash
npm install
cp -n .env.example .env.local   # 仅当 .env.local 不存在时复制，然后填入 MySQL 密码
npm run db:setup             # 建库 + 迁移 + 示例数据
npm run dev                  # http://localhost:3006
```

| 路径 | 说明 |
| --- | --- |
| `src/db/schema.ts` | Drizzle 表结构（类型源头） |
| `src/server/orpc.ts` | oRPC 基础构建器、上下文、中间件 |
| `src/server/routers/todo.ts` | 业务过程 `todo.*` |
| `src/app/rpc/[[...rest]]/route.ts` | HTTP 入口（RPCHandler） |
| `src/lib/orpc.ts` / `orpc.server.ts` | 同构客户端（浏览器走 HTTP，SSR 进程内直调） |
| `src/app/page.tsx` / `todo-app.tsx` | Server / Client Component |
