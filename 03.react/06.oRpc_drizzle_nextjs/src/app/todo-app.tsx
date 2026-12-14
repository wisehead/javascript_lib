'use client'

import { isDefinedError } from '@orpc/client'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState, type FormEvent } from 'react'
import { orpc } from '@/lib/orpc'

type Filter = 'all' | 'active' | 'done'
type Priority = 'low' | 'medium' | 'high'

const PRIORITY_LABEL: Record<Priority, string> = { low: '低', medium: '中', high: '高' }

export function TodoApp() {
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<Filter>('all')
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [message, setMessage] = useState<string | null>(null)

  // 查询：返回值类型由服务端 handler 自动推导为 Todo[]
  const list = useQuery(orpc.todo.list.queryOptions({ input: { filter } }))
  const stats = useQuery(orpc.todo.stats.queryOptions())

  // 任意写操作成功后，让 todo.* 下所有查询失效重取
  const invalidate = () => queryClient.invalidateQueries({ queryKey: orpc.todo.key() })

  // 普通错误（如 Zod 校验失败 BAD_REQUEST、网络错误）
  const onError = (error: Error) => setMessage(error.message)

  const create = useMutation(
    orpc.todo.create.mutationOptions({
      onSuccess: () => {
        setTitle('')
        setMessage(null)
        invalidate()
      },
      onError,
    }),
  )

  // toggle / remove 声明了 .errors({ NOT_FOUND })，这里的 error 是联合类型：
  // isDefinedError 收窄后 error.code === 'NOT_FOUND'，error.data.id 为 number
  const toggle = useMutation(
    orpc.todo.toggle.mutationOptions({
      onSuccess: invalidate,
      onError: (error) =>
        isDefinedError(error) ? setMessage(`${error.message}（id=${error.data.id}）`) : onError(error),
    }),
  )
  const remove = useMutation(
    orpc.todo.remove.mutationOptions({
      onSuccess: invalidate,
      onError: (error) =>
        isDefinedError(error) ? setMessage(`${error.message}（id=${error.data.id}）`) : onError(error),
    }),
  )
  const clearDone = useMutation(orpc.todo.clearDone.mutationOptions({ onSuccess: invalidate, onError }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    create.mutate({ title, priority })
  }

  return (
    <section className="card">
      <form onSubmit={submit} className="row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="要做点什么？（空标题可触发服务端 Zod 校验错误）"
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)}>
          <option value="high">高优先级</option>
          <option value="medium">中优先级</option>
          <option value="low">低优先级</option>
        </select>
        <button type="submit" disabled={create.isPending}>
          {create.isPending ? '添加中…' : '添加'}
        </button>
      </form>

      {message && <p className="error">⚠ {message}</p>}

      <div className="toolbar">
        <div className="tabs">
          {(['all', 'active', 'done'] as const).map((f) => (
            <button key={f} className={f === filter ? 'active' : ''} onClick={() => setFilter(f)}>
              {{ all: '全部', active: '未完成', done: '已完成' }[f]}
            </button>
          ))}
        </div>
        {stats.data && (
          <span className="stats">
            共 {stats.data.total} · 未完成 {stats.data.active} · 已完成 {stats.data.done} · 高优待办{' '}
            {stats.data.high}
          </span>
        )}
      </div>

      {list.isPending ? (
        <p className="muted">加载中…</p>
      ) : list.isError ? (
        <p className="error">加载失败：{list.error.message}</p>
      ) : list.data.length === 0 ? (
        <p className="muted">暂无数据</p>
      ) : (
        <ul className="list">
          {list.data.map((t) => (
            <li key={t.id} className={t.done ? 'done' : ''}>
              <input type="checkbox" checked={t.done} onChange={() => toggle.mutate({ id: t.id })} />
              <span className={`badge ${t.priority}`}>{PRIORITY_LABEL[t.priority]}</span>
              <span className="title">{t.title}</span>
              {/* createdAt 是真正的 Date 对象：oRPC 序列化器保留了类型 */}
              <time>{t.createdAt.toLocaleString('zh-CN', { hour12: false })}</time>
              <button className="ghost" onClick={() => remove.mutate({ id: t.id })}>
                删除
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="footer">
        <button className="ghost" onClick={() => remove.mutate({ id: 999999 })}>
          演示类型化错误（删除不存在的 id）
        </button>
        <button className="ghost" onClick={() => clearDone.mutate({})} disabled={!stats.data?.done}>
          清除已完成
        </button>
      </div>
    </section>
  )
}
