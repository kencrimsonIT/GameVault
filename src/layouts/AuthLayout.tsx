import {Outlet} from 'react-router-dom'
import AuthHeader from '../components/AuthHeader'
import Footer from '../components/Footer'
import styles from './AuthLayout.module.scss'

const AuthLayout = () => {
    return (
        <div className={styles.page}>
            <AuthHeader/>

            <main className={styles.main}>
                <Outlet/>
            </main>

            <Footer/>
        </div>
    )
}

export default AuthLayout
