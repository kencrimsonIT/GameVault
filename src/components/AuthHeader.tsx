import {ArrowLeft, Terminal} from 'lucide-react'
import {Link} from 'react-router-dom'
import styles from './AuthHeader.module.scss'

const AuthHeader = () => {
    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <Link className={styles.brand} to="/">
                    <Terminal className={styles.brandIcon} size={24} aria-hidden="true"/>
                    <span>GameVault</span>
                </Link>

                <Link className={styles.backLink} to="/">
                    <ArrowLeft size={18} aria-hidden="true"/>
                    Trang chủ
                </Link>
            </div>
        </header>
    )
}

export default AuthHeader
