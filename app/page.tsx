"use client";

import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, text: "牛乳を買う", done: false },
  { id: 2, text: "Next.js のドキュメントを読む", done: true },
  { id: 3, text: "運動する", done: false },
];

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [input, setInput] = useState("");
  const [nextId, setNextId] = useState(initialTodos.length + 1);

  function addTodo() {
    const text = input.trim();
    if (!text) return;
    setTodos([...todos, { id: nextId, text, done: false }]);
    setNextId(nextId + 1);
    setInput("");
  }

  function toggleTodo(id: number) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") addTodo();
  }

  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-900 flex flex-col items-center py-20 px-4">
      <div className="w-full max-w-lg bg-white dark:bg-zinc-800 rounded-2xl shadow-xl p-10">
        {/* タイトル */}
        <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100 mb-8 text-center tracking-tight">
          Todoアプリ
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
            onClick={addTodo}
            className="rounded-xl bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white font-semibold px-7 py-3 text-base shadow-sm transition-colors"
          >
            追加
          </button>
        </div>

        {/* Todo リスト */}
        {todos.length === 0 ? (
          <p className="text-center text-sm text-zinc-400 dark:text-zinc-500 py-8">
            タスクがありません
          </p>
        ) : (
          <ul className="flex flex-col gap-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-4 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-700/50 px-4 py-4 group"
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-5 h-5 accent-blue-500 cursor-pointer shrink-0"
                />
                <span
                  className={`flex-1 text-sm ${
                    todo.done
                      ? "line-through text-zinc-400 dark:text-zinc-500"
                      : "text-zinc-700 dark:text-zinc-200"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  aria-label="削除"
                  className="shrink-0 text-zinc-300 hover:text-red-500 dark:text-zinc-600 dark:hover:text-red-400 transition-colors text-lg leading-none"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* フッター統計 */}
        {todos.length > 0 && (
          <p className="mt-6 text-xs text-zinc-400 dark:text-zinc-500 text-right">
            {todos.filter((t) => t.done).length} / {todos.length} 件完了
          </p>
        )}
      </div>
    </div>
  );
}
