import { createClient } from '@supabase/supabase-js'

// 環境変数から Supabase の接続情報を取得
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Supabase クライアントを作成してエクスポート
export const supabase = createClient(supabaseUrl, supabaseKey)
