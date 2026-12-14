import { todoRouter } from './routers/todo'

/** 根路由：对象嵌套即命名空间，客户端调用为 client.todo.list(...) */
export const router = {
  todo: todoRouter,
}

/** 只导出类型给客户端 —— 前后端共享类型而不共享代码 */
export type AppRouter = typeof router
