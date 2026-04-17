'use client'

import { useState, useTransition } from 'react'
import { addTodo, toggleTodo, deleteTodo } from './actions'

// ToDo の型定義
type Todo = {
  id: number
  text: string
  done: boolean
}

type Props = {
  initialTodos: Todo[]
}

export default function TodoClient({ initialTodos }: Props) {
  const [input, setInput] = useState('')
  // isPending: サーバーへのリクエスト中は true になる
  const [isPending, startTransition] = useTransition()

  // ToDo を追加する
  function handleAdd() {
    const text = input.trim()
    if (!text) return

    startTransition(async () => {
      await addTodo(text)
      setInput('')
    })
  }

  // チェックボックスの切り替え
  function handleToggle(id: number, done: boolean) {
    startTransition(async () => {
      await toggleTodo(id, done)
    })
  }

  // ToDo を削除する
  function handleDelete(id: number) {
    startTransition(async () => {
      await deleteTodo(id)
    })
  }

  // Enter キーで追加できるようにする
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900 flex flex-col items-center py-20 px-4">
      <div className="w-full max-w-lg bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-10">
        {/* タイトル */}
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-8 text-center tracking-tight">
          My App
        </h1>

        {/* 入力エリア */}
        <div className="flex gap-2 mb-8">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="新しいタスクを入力..."
            className="flex-1 rounded-lg border border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            disabled={isPending}
            className="rounded-xl bg-blue-500 hover:bg-blue-600 active:bg-blue-700 disabled:opacity-50 text-white font-semibold px-7 py-3 text-base shadow-sm transition-colors"
          >
            {isPending ? '...' : '追加'}
          </button>
        </div>

        {/* ToDo リスト */}
        {initialTodos.length === 0 ? (
          <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 py-8">
            タスクがありません
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {initialTodos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-700/50 px-4 py-4 group"
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => handleToggle(todo.id, todo.done)}
                  className="w-5 h-5 accent-blue-500 cursor-pointer shrink-0"
                />
                <span
                  className={`flex-1 text-sm ${
                    todo.done
                      ? 'line-through text-zinc-400 dark:text-zinc-500'
                      : 'text-zinc-700 dark:text-zinc-200'
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => handleDelete(todo.id)}
                  aria-label="削除"
                  disabled={isPending}
                  className="shrink-0 text-zinc-300 hover:text-red-500 dark:text-zinc-600 dark:hover:text-red-400 disabled:opacity-50 transition-colors text-lg leading-none"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* 完了数の表示 */}
        {initialTodos.length > 0 && (
          <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-500 text-right">
            {initialTodos.filter((t) => t.done).length} / {initialTodos.length} 件完了
          </p>
        )}
      </div>
    </div>
  )
}
