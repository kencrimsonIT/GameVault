import {ArrowLeft, Terminal} from 'lucide-react'
import {Link, Outlet} from 'react-router-dom'
import Footer from '../components/Footer'
import styles from './AuthLayout.module.scss'

const AuthLayout = () => {
    return (
        <div className={styles.page}>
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

            <main className={styles.main}>
                <Outlet/>
            </main>

            <Footer/>
        </div>
    )
}

export default AuthLayout
