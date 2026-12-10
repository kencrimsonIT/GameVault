import {Search, ShoppingCart, User} from 'lucide-react'
import {Link, NavLink} from 'react-router-dom'
import {selectIsAuthenticated} from '../features/auth'
import {selectCartCount} from '../features/cart'
import {useAppSelector} from '../store/hooks'
import styles from './MainHeader.module.scss'

type MainHeaderProps = {
    sticky?: boolean
    searchPlaceholder?: string
    searchShortcut?: string
}

const navLinks = [
    {label: 'Trang chủ', to: '/'},
    {label: 'Games', to: '/games'},
    {label: 'Wishlist', to: '/wishlist'},
]

const MainHeader = ({sticky = false, searchPlaceholder, searchShortcut}: MainHeaderProps) => {
    const cartCount = useAppSelector(selectCartCount)
    const isAuthenticated = useAppSelector(selectIsAuthenticated)

    return (
        <header className={sticky ? `${styles.header} ${styles.headerSticky}` : styles.header}>
            <div className={styles.headerInner}>
                <div className={styles.headerGroup}>
                    <Link className={styles.brand} to="/">
                        <span>GameVault</span>
                    </Link>

                    <nav className={styles.nav} aria-label="Điều hướng chính">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                end={link.to === '/'}
                                className={({isActive}) =>
                                    isActive
                                        ? `${styles.navLink} ${styles.navLinkActive}`
                                        : styles.navLink
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className={styles.headerActions}>
                    {searchPlaceholder && (
                        <div className={styles.search}>
                            <Search className={styles.searchIcon} size={18} aria-hidden="true"/>
                            <input
                                className={styles.searchInput}
                                type="search"
                                placeholder={searchPlaceholder}
                                aria-label={searchPlaceholder}
                            />
                            {searchShortcut && (
                                <kbd className={styles.searchShortcut}>{searchShortcut}</kbd>
                            )}
                        </div>
                    )}

                    <div className={styles.iconGroup}>
                        <Link className={styles.iconButton} to="/cart" aria-label="Giỏ hàng">
                            <ShoppingCart size={20} aria-hidden="true"/>
                            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
                        </Link>
                        <Link
                            className={styles.iconButton}
                            to={isAuthenticated ? '/profile' : '/auth'}
                            aria-label="Tài khoản"
                        >
                            <User size={20} aria-hidden="true"/>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default MainHeader
