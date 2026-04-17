'use server'

import { revalidatePath } from 'next/cache'
import { supabase } from '@/lib/supabase'

// ToDo を新規追加する
export async function addTodo(text: string) {
  const { error } = await supabase
    .from('todos')
    .insert({ text, done: false })

  if (error) throw new Error(error.message)

  // ページのキャッシュを更新して再取得させる
  revalidatePath('/')
}

// ToDo の完了状態を切り替える
export async function toggleTodo(id: number, done: boolean) {
  const { error } = await supabase
    .from('todos')
    .update({ done: !done })
    .eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/')
}

// ToDo を削除する
export async function deleteTodo(id: number) {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)

  revalidatePath('/')
}
