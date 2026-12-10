import { createClient } from '@supabase/supabase-js'
import type { SupabaseClient } from '@supabase/supabase-js'
import { env } from '../config/env'

export const SUPABASE_NOT_CONFIGURED_MESSAGE =
    'Tính năng này chưa được cấu hình. Vui lòng thêm VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY vào file .env.'

const hasValidUrl = () => {
    if (!env.supabaseUrl || !env.supabaseAnonKey) {
        return false
    }

    try {
        new URL(env.supabaseUrl)
        return true
    } catch {
        return false
    }
}

const createSupabaseClient = (): SupabaseClient | null => {
    if (!hasValidUrl()) {
        return null
    }

    try {
        return createClient(env.supabaseUrl, env.supabaseAnonKey, {
            auth: {
                flowType: 'pkce',
                detectSessionInUrl: true,
                persistSession: true,
                autoRefreshToken: true,
            },
        })
    } catch {
        return null
    }
}

export const supabaseClient = createSupabaseClient()

export const isSupabaseConfigured = Boolean(supabaseClient)
