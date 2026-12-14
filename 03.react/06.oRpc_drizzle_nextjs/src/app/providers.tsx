'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { makeQueryClient } from '@/lib/query-client'

export function Providers({ children }: { children: ReactNode }) {
  // 每个浏览器会话一个 QueryClient（useState 保证不随重渲染重建）
  const [queryClient] = useState(makeQueryClient)
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
