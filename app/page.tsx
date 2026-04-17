import { supabase } from '@/lib/supabase'
import TodoClient from './TodoClient'

// サーバー側で Supabase から ToDo 一覧を取得する
export default async function Home() {
  const { data: todos, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) {
    console.error('Supabase エラー:', error.message)
  }

  // クライアントコンポーネントに初期データを渡す
  return <TodoClient initialTodos={todos ?? []} />
}
