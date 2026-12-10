import {
    SUPABASE_NOT_CONFIGURED_MESSAGE,
    supabaseClient as socialAuthClient,
} from '../../../services/supabase'
import { authApi, AuthApiError, getAuthErrorMessage } from './authApi'
import type {
    AuthSession,
    SocialAuthProfile,
    SocialAuthProvider,
} from '../types/auth.types'

const CALLBACK_PATH = '/auth/callback'
const PROVIDER_LABELS: Record<SocialAuthProvider, string> = {
    google: 'Google',
    facebook: 'Facebook',
    discord: 'Discord',
}
const REDIRECT_STORAGE_KEY = 'gamevault.auth.social-redirect'
const PROVIDER_STORAGE_KEY = 'gamevault.auth.social-provider';
const SESSION_POLL_ATTEMPTS = 12
const SESSION_POLL_INTERVAL_MS = 250

export class SocialAuthError extends Error {
    constructor(message: string) {
        super(message)
        this.name = 'SocialAuthError'
    }
}

export const isSocialAuthConfigured = Boolean(socialAuthClient)

const toSafeRedirectPath = (value: string | null | undefined) => {
    if (!value || !value.startsWith('/') || value.startsWith('//')) {
        return '/'
    }

    return value
}

const readString = (value: unknown) => {
    if (typeof value !== 'string' || !value.trim()) {
        return ''
    }

    return value.trim()
}

const isSocialProvider = (value: unknown): value is SocialAuthProvider =>
    value === 'google' || value === 'facebook' || value === 'discord'

const consumeSelectedProvider = (): SocialAuthProvider => {
    const provider = sessionStorage.getItem(PROVIDER_STORAGE_KEY)
    sessionStorage.removeItem(PROVIDER_STORAGE_KEY)

    if (!isSocialProvider(provider)) {
        throw new SocialAuthError('Không xác định được nhà cung cấp đăng nhập. Vui lòng thử lại.')
    }

    return provider
}

const summarizeProviderError = (value: string) => {
    const text = decodeURIComponent(value.replace(/\+/g, ' ')).trim()

    return text.length > 160 ? `${text.slice(0, 157)}...` : text
}

const describeProviderError = (message: string) =>
    message ? ` (${summarizeProviderError(message)})` : ''

const readOAuthUrlError = () => {
    const searchParams = new URLSearchParams(window.location.search)
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''))

    return (
        searchParams.get('error_description') ??
        hashParams.get('error_description') ??
        searchParams.get('error') ??
        hashParams.get('error')
    )
}

const waitForSession = async () => {
    if (!socialAuthClient) {
        throw new SocialAuthError(SUPABASE_NOT_CONFIGURED_MESSAGE)
    }

    const oauthError = readOAuthUrlError()

    if (oauthError) {
        throw new SocialAuthError(
            `Nhà cung cấp đã từ chối yêu cầu đăng nhập. Vui lòng thử lại.${describeProviderError(oauthError)}`,
        )
    }

    for (let attempt = 0; attempt < SESSION_POLL_ATTEMPTS; attempt += 1) {
        const { data, error } = await socialAuthClient.auth.getSession()

        if (error) {
            throw new SocialAuthError(
                `Không thể xác thực phiên đăng nhập mạng xã hội. Vui lòng thử lại.${describeProviderError(error.message)}`,
            )
        }

        if (data.session) {
            return data.session
        }

        await new Promise((resolve) => {
            window.setTimeout(resolve, SESSION_POLL_INTERVAL_MS)
        })
    }

    throw new SocialAuthError(
        'Phiên đăng nhập mạng xã hội không hợp lệ hoặc đã hết hạn. Vui lòng thử lại.',
    )
}

const readProfile = async (): Promise<SocialAuthProfile> => {
    const provider = consumeSelectedProvider();
    const session = await waitForSession()
    const { user } = session
    const metadata = user.user_metadata ?? {}
    const identityData = user.identities?.[0]?.identity_data ?? {}

    const email =
        readString(user.email) ||
        readString(metadata.email) ||
        readString(identityData.email)

    if (!email) {
        throw new SocialAuthError(
            'Tài khoản mạng xã hội không chia sẻ địa chỉ email. Vui lòng cấp quyền email và thử lại.',
        )
    }

    const fullName =
        readString(metadata.full_name) ||
        readString(metadata.name) ||
        readString(identityData.full_name) ||
        readString(identityData.name) ||
        email.split('@')[0]

    const avatar =
        readString(metadata.avatar_url) ||
        readString(metadata.picture) ||
        readString(identityData.avatar_url) ||
        readString(identityData.picture)

    return {
        provider,
        fullName,
        email,
        avatar,
        emailVerified: Boolean(user.email_confirmed_at),
        accessToken: session.access_token,
    }
}

let completionPromise: Promise<AuthSession> | null = null

export const completeSocialAuth = () => {
    if (!completionPromise) {
        completionPromise = readProfile()
            .then((profile) => authApi.loginWithSocial(profile))
            .catch((error: unknown) => {
                completionPromise = null
                throw error
            })
    }

    return completionPromise
}

export const startSocialAuth = async (
    provider: SocialAuthProvider,
    redirectPath = '/',
) => {
    if (!socialAuthClient) {
        throw new SocialAuthError(SUPABASE_NOT_CONFIGURED_MESSAGE)
    }

    sessionStorage.setItem(REDIRECT_STORAGE_KEY, toSafeRedirectPath(redirectPath))
    sessionStorage.setItem(PROVIDER_STORAGE_KEY, provider)

    const { error } = await socialAuthClient.auth.signInWithOAuth({
        provider,
        options: {
            redirectTo: `${window.location.origin}${CALLBACK_PATH}`,
            ...(provider === 'google'
                ? { queryParams: { prompt: 'select_account' } }
                : {}),
        },
    })

    if (error) {
        sessionStorage.removeItem(REDIRECT_STORAGE_KEY)
        sessionStorage.removeItem(PROVIDER_STORAGE_KEY)
        throw new SocialAuthError(
            `Không thể bắt đầu đăng nhập bằng ${PROVIDER_LABELS[provider]}. ${error.message}`,
        )
    }
}

export const consumeSocialRedirectPath = () => {
    const path = sessionStorage.getItem(REDIRECT_STORAGE_KEY)

    sessionStorage.removeItem(REDIRECT_STORAGE_KEY)

    return toSafeRedirectPath(path)
}

export const signOutOfSocialAuth = async () => {
    if (!socialAuthClient) {
        return
    }

    try {
        await socialAuthClient.auth.signOut({ scope: 'local' })
    } catch {
        // The local app session is cleared regardless of the remote sign-out result.
    }
}

export const getSocialAuthErrorMessage = (error: unknown) => {
    if (error instanceof SocialAuthError || error instanceof AuthApiError) {
        return error.message
    }

    return getAuthErrorMessage(error)
}
