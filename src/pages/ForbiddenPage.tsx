import {Headset, Home, Lock, LogIn} from 'lucide-react'
import {Link} from 'react-router-dom'
import Footer from '../components/Footer'
import MainHeader from '../components/MainHeader'
import styles from './ForbiddenPage.module.scss'

const ForbiddenPage = () => {
    return (
        <div className={styles.page}>
            <MainHeader searchPlaceholder="Tìm kiếm trò chơi..." searchShortcut="⌘K"/>

            <main className={styles.main}>
                <div className={styles.content}>
                    <div className={styles.badge}>
                        <span className={styles.badgeDot} aria-hidden="true"/>
                        <span>403 • ACCESS_DENIED</span>
                    </div>

                    <div className={styles.errorCodeWrap}>
                        <span className={styles.errorCode}>403</span>
                        <Lock className={styles.errorLock} size={28} strokeWidth={2.5} aria-hidden="true"/>
                    </div>

                    <h1 className={styles.title}>Bạn không có quyền truy cập trang này</h1>

                    <p className={styles.description}>
                        Khu vực này yêu cầu quyền quản trị viên hoặc bạn cần đăng nhập bằng tài khoản
                        có đặc quyền để tiếp tục.
                    </p>

                    <section className={styles.diagnostics} aria-label="Thông tin chẩn đoán">
                        <div className={styles.diagnosticsHeader}>
                            <span className={styles.diagnosticsLabel}>Mã tham chiếu phiên</span>
                            <span className={styles.diagnosticsReference}>GV-ERR-SEC-40392</span>
                        </div>

                        <div className={styles.diagnosticsGrid}>
                            <div>
                                <span className={styles.diagnosticsKey}>Tài nguyên:</span> /admin/vault-matrix
                            </div>
                            <div className={styles.diagnosticsRight}>
                                <span className={styles.diagnosticsKey}>Quyền hạn:</span> Level 0 (Guest)
                            </div>
                        </div>
                    </section>

                    <div className={styles.buttons}>
                        <Link className={styles.primaryButton} to="/">
                            <Home size={18} aria-hidden="true"/>
                            Về trang chủ
                        </Link>
                        <Link className={styles.secondaryButton} to="/login">
                            <LogIn size={18} aria-hidden="true"/>
                            Đăng nhập tài khoản
                        </Link>
                    </div>

                    <p className={styles.support}>
                        <Headset size={16} aria-hidden="true"/>
                        <span>
              Cần hỗ trợ? Liên hệ bộ phận{' '}
                            <a className={styles.supportLink} href="#">
                Chăm sóc khách hàng GameVault 24/7
              </a>
              .
            </span>
                    </p>
                </div>
            </main>

            <Footer/>
        </div>
    )
}

export default ForbiddenPage
