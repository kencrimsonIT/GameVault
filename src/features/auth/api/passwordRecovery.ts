import type { Session } from '@supabase/supabase-js'
import {
    SUPABASE_NOT_CONFIGURED_MESSAGE,
    supabaseClient,
} from '../../../services/supabase'
import { authApi, AuthApiError, getAuthErrorMessage } from './authApi'
import type { PasswordRecoveryRequest } from '../types/auth.types'

const RESET_PATH = '/auth/reset-password'
const SESSION_POLL_ATTEMPTS = 8
const SESSION_POLL_INTERVAL_MS = 250

export class PasswordRecoveryError extends Error {
    constructor(message: string) {
        super(message)
        this.name = 'PasswordRecoveryError'
    }
}

const sleep = (ms: number) =>
    new Promise((resolve) => {
        window.setTimeout(resolve, ms)
    })

const readUrlError = () => {
    const searchParams = new URLSearchParams(window.location.search)
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))

    return (
        searchParams.get('error_description') ??
        hashParams.get('error_description') ??
        searchParams.get('error_code') ??
        hashParams.get('error_code') ??
        searchParams.get('error') ??
        hashParams.get('error')
    )
}

const mapSupabaseError = (status: number | undefined) => {
    if (status === 429) {
        return 'Bạn đã yêu cầu đặt lại mật khẩu quá nhiều lần. Vui lòng thử lại sau ít phút.'
    }

    if (status === 422) {
        return 'Mật khẩu mới không hợp lệ. Vui lòng chọn mật khẩu mạnh hơn.'
    }

    return 'Không thể gửi liên kết đặt lại mật khẩu. Vui lòng thử lại.'
}

export const requestPasswordRecovery = async (payload: PasswordRecoveryRequest) => {
    if (!supabaseClient) {
        throw new PasswordRecoveryError(SUPABASE_NOT_CONFIGURED_MESSAGE)
    }

    await authApi.requestPasswordReset(payload)

    const { error } = await supabaseClient.auth.resetPasswordForEmail(
        payload.email.trim().toLowerCase(),
        { redirectTo: `${window.location.origin}${RESET_PATH}` },
    )

    if (error) {
        throw new PasswordRecoveryError(mapSupabaseError(error.status))
    }
}

export const readRecoverySession = async (): Promise<Session> => {
    if (!supabaseClient) {
        throw new PasswordRecoveryError(SUPABASE_NOT_CONFIGURED_MESSAGE)
    }

    const urlError = readUrlError()

    for (let attempt = 0; attempt < SESSION_POLL_ATTEMPTS; attempt += 1) {
        const { data, error } = await supabaseClient.auth.getSession()

        if (error) {
            throw new PasswordRecoveryError(
                'Không thể xác thực liên kết đặt lại mật khẩu. Vui lòng thử lại.',
            )
        }

        if (data.session?.user.email) {
            return data.session
        }

        await sleep(SESSION_POLL_INTERVAL_MS)
    }

    if (urlError) {
        throw new PasswordRecoveryError(
            'Liên kết đặt lại mật khẩu đã hết hạn hoặc đã được sử dụng. Vui lòng yêu cầu liên kết mới.',
        )
    }

    throw new PasswordRecoveryError(
        'Không tìm thấy phiên đặt lại mật khẩu hợp lệ. Hãy mở liên kết trong email trên cùng trình duyệt bạn dùng để yêu cầu, hoặc gửi lại liên kết mới.',
    )
}

export const updateRecoveredPassword = async (email: string, password: string) => {
    if (!supabaseClient) {
        throw new PasswordRecoveryError(SUPABASE_NOT_CONFIGURED_MESSAGE)
    }

    const { error } = await supabaseClient.auth.updateUser({ password })

    if (error) {
        throw new PasswordRecoveryError(mapSupabaseError(error.status))
    }

    await authApi.updatePasswordByEmail(email, password)
}

export const endRecoverySession = async () => {
    if (!supabaseClient) {
        return
    }

    try {
        await supabaseClient.auth.signOut({ scope: 'local' })
    } catch {
        // The app session is independent of the Supabase recovery session.
    }
}

export const getPasswordRecoveryErrorMessage = (error: unknown) => {
    if (error instanceof PasswordRecoveryError || error instanceof AuthApiError) {
        return error.message
    }

    return getAuthErrorMessage(error)
}
