import {SiDiscord, SiFacebook, SiGoogle} from '@icons-pack/react-simple-icons'
import {AlertCircle, Loader2} from 'lucide-react'
import {useState} from 'react'
import {
    getSocialAuthErrorMessage,
    startSocialAuth,
} from '../api/socialAuth'
import type { SocialAuthProvider } from '../types/auth.types'
import styles from './SocialAuthButtons.module.scss'

interface SocialAuthButtonsProps {
    redirectPath?: string
}

const providers: {
    id: SocialAuthProvider
    label: string
    icon: typeof SiGoogle
}[] = [
    {id: 'google', label: 'Google', icon: SiGoogle},
    {id: 'facebook', label: 'Facebook', icon: SiFacebook},
    {id: 'discord', label: 'Discord', icon: SiDiscord},
]

const SocialAuthButtons = ({ redirectPath = '/' }: SocialAuthButtonsProps) => {
    const [pendingProvider, setPendingProvider] = useState<SocialAuthProvider | null>(null)
    const [error, setError] = useState<string | null>(null)

    const handleProviderClick = async (provider: SocialAuthProvider) => {
        if (pendingProvider) {
            return
        }

        setPendingProvider(provider)
        setError(null)

        try {
            await startSocialAuth(provider, redirectPath)
        } catch (authError) {
            setError(getSocialAuthErrorMessage(authError))
            setPendingProvider(null)
        }
    }

    return (
        <div className={styles.wrapper}>
            {error && (
                <div className={styles.alert} role="alert">
                    <AlertCircle className={styles.alertIcon} size={18} aria-hidden="true"/>
                    <span>{error}</span>
                </div>
            )}

            <div className={styles.providers}>
                {providers.map((provider) => {
                    const isPending = pendingProvider === provider.id
                    const Icon = provider.icon

                    return (
                        <button
                            key={provider.id}
                            className={styles.providerButton}
                            type="button"
                            onClick={() => void handleProviderClick(provider.id)}
                            disabled={pendingProvider !== null}
                            title={`Tiếp tục với ${provider.label}`}
                            aria-label={`Tiếp tục với ${provider.label}`}
                            aria-busy={isPending}
                        >
                            {isPending ? (
                                <Loader2
                                    className={styles.spinner}
                                    size={20}
                                    aria-hidden="true"
                                />
                            ) : (
                                <Icon className={styles.providerIcon} size={20} color="default" aria-hidden="true"/>
                            )}
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default SocialAuthButtons
