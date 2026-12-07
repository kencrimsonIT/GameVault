import { zodResolver } from '@hookform/resolvers/zod'
import {
    AlertCircle,
    ArrowLeft,
    CheckCircle2,
    Eye,
    EyeOff,
    KeyRound,
    Loader2,
    Lock,
    ShieldCheck,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import {
    endRecoverySession,
    getPasswordRecoveryErrorMessage,
    readRecoverySession,
    updateRecoveredPassword,
} from '../api/passwordRecovery'
import { resetPasswordSchema } from '../validation'
import type { ResetPasswordFormValues } from '../validation'
import formStyles from '../components/AuthForm.module.scss'
import styles from './ResetPasswordPage.module.scss'

type RecoveryPhase = 'checking' | 'ready' | 'invalid' | 'done'

const ResetPasswordPage = () => {
    const [phase, setPhase] = useState<RecoveryPhase>('checking')
    const [email, setEmail] = useState('')
    const [linkError, setLinkError] = useState<string | null>(null)
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordFormValues>({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {
            password: '',
            confirmPassword: '',
        },
    })

    useEffect(() => {
        let isActive = true

        const loadRecoverySession = async () => {
            try {
                const session = await readRecoverySession()

                if (!isActive) {
                    return
                }

                setEmail(session.user.email ?? '')
                setPhase('ready')
            } catch (error) {
                if (!isActive) {
                    return
                }

                setLinkError(getPasswordRecoveryErrorMessage(error))
                setPhase('invalid')
            }
        }

        void loadRecoverySession()

        return () => {
            isActive = false
        }
    }, [])

    const onSubmit = handleSubmit(async ({ password }) => {
        setSubmitError(null)

        try {
            await updateRecoveredPassword(email, password)
            await endRecoverySession()
            setPhase('done')
        } catch (error) {
            setSubmitError(getPasswordRecoveryErrorMessage(error))
        }
    })

    const renderBody = () => {
        if (phase === 'checking') {
            return (
                <>
                    <p className={styles.subtitle}>
                        Đang xác thực liên kết đặt lại mật khẩu của bạn. Vui lòng không đóng
                        cửa sổ này.
                    </p>
                    <Loader2 className={styles.spinner} size={24} aria-hidden="true"/>
                </>
            )
        }

        if (phase === 'invalid') {
            return (
                <>
                    <div className={styles.alert} role="alert">
                        <AlertCircle className={styles.alertIcon} size={18} aria-hidden="true"/>
                        <span>{linkError}</span>
                    </div>

                    <Link className={formStyles.submit} to="/auth/forgot-password">
                        <span>Yêu cầu liên kết mới</span>
                        <KeyRound size={18} aria-hidden="true"/>
                    </Link>

                    <div className={styles.footer}>
                        <Link className={styles.backLink} to="/auth">
                            <ArrowLeft size={16} aria-hidden="true"/>
                            Quay lại trang Đăng nhập
                        </Link>
                    </div>
                </>
            )
        }

        if (phase === 'done') {
            return (
                <>
                    <div className={styles.success} role="status">
                        <CheckCircle2 className={styles.successIcon} size={20} aria-hidden="true"/>
                        <p className={styles.successText}>
                            Mật khẩu của bạn đã được cập nhật. Hãy đăng nhập bằng mật khẩu mới.
                        </p>
                    </div>

                    <Link className={formStyles.submit} to="/auth">
                        <span>Đăng nhập ngay</span>
                        <ArrowLeft size={18} aria-hidden="true"/>
                    </Link>
                </>
            )
        }

        return (
            <>
                <p className={styles.account}>
                    Đặt lại mật khẩu cho <strong>{email}</strong>
                </p>

                <form className={formStyles.form} onSubmit={onSubmit} noValidate>
                    {submitError && (
                        <div className={formStyles.alert} role="alert">
                            <AlertCircle
                                className={formStyles.alertIcon}
                                size={18}
                                aria-hidden="true"
                            />
                            <span>{submitError}</span>
                        </div>
                    )}

                    <div className={formStyles.field}>
                        <label className={formStyles.label} htmlFor="reset-password">
                            Mật khẩu mới
                        </label>
                        <div className={formStyles.inputWrap}>
                            <Lock className={formStyles.inputIcon} size={18} aria-hidden="true"/>
                            <input
                                className={`${formStyles.input} ${
                                    formStyles.inputWithToggle
                                } ${errors.password ? formStyles.inputError : ''}`}
                                id="reset-password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                placeholder="Tối thiểu 8 ký tự"
                                aria-invalid={errors.password ? true : undefined}
                                aria-describedby={
                                    errors.password ? 'reset-password-error' : undefined
                                }
                                {...register('password')}
                            />
                            <button
                                className={formStyles.toggle}
                                type="button"
                                onClick={() => setShowPassword((visible) => !visible)}
                                aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                            >
                                {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        </div>
                        {errors.password && (
                            <p className={formStyles.fieldError} id="reset-password-error">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    <div className={formStyles.field}>
                        <label className={formStyles.label} htmlFor="reset-confirm">
                            Xác nhận mật khẩu mới
                        </label>
                        <div className={formStyles.inputWrap}>
                            <ShieldCheck
                                className={formStyles.inputIcon}
                                size={18}
                                aria-hidden="true"
                            />
                            <input
                                className={`${formStyles.input} ${
                                    formStyles.inputWithToggle
                                } ${errors.confirmPassword ? formStyles.inputError : ''}`}
                                id="reset-confirm"
                                type={showConfirmPassword ? 'text' : 'password'}
                                autoComplete="new-password"
                                placeholder="Nhập lại mật khẩu mới"
                                aria-invalid={errors.confirmPassword ? true : undefined}
                                aria-describedby={
                                    errors.confirmPassword ? 'reset-confirm-error' : undefined
                                }
                                {...register('confirmPassword')}
                            />
                            <button
                                className={formStyles.toggle}
                                type="button"
                                onClick={() => setShowConfirmPassword((visible) => !visible)}
                                aria-label={
                                    showConfirmPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'
                                }
                            >
                                {showConfirmPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
                            </button>
                        </div>
                        {errors.confirmPassword && (
                            <p className={formStyles.fieldError} id="reset-confirm-error">
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    <button className={formStyles.submit} type="submit" disabled={isSubmitting}>
                        <span>{isSubmitting ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}</span>
                        {isSubmitting ? (
                            <Loader2 className={formStyles.spinner} size={18} aria-hidden="true"/>
                        ) : (
                            <KeyRound size={18} aria-hidden="true"/>
                        )}
                    </button>
                </form>

                <div className={styles.footer}>
                    <Link className={styles.backLink} to="/auth">
                        <ArrowLeft size={16} aria-hidden="true"/>
                        Quay lại trang Đăng nhập
                    </Link>
                </div>
            </>
        )
    }

    const icon =
        phase === 'invalid' ? (
            <AlertCircle className={styles.errorIcon} size={30} aria-hidden="true"/>
        ) : phase === 'done' ? (
            <CheckCircle2 className={styles.successIcon} size={30} aria-hidden="true"/>
        ) : (
            <Lock size={30} aria-hidden="true"/>
        )

    return (
        <div className={styles.card}>
            <div className={styles.iconWrap}>
                {icon}
                <span className={styles.cornerTag} aria-hidden="true"/>
            </div>

            <div className={styles.header}>
                <h1 className={styles.title}>Đặt lại mật khẩu</h1>
            </div>

            {renderBody()}
        </div>
    )
}

export default ResetPasswordPage
