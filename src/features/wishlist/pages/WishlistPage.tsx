import {Link} from "react-router-dom";
import {useGetGamesQuery} from "../../games/api/gameApi.ts";
import GameCard from "../../games/components/GameCard.tsx";
import {useAppDispatch, useAppSelector} from "../../../store/hooks.ts";
import {clearWishlist, selectWishlistIds} from "../slices/wishlistSlice.ts";
import styles from "./WishlistPage.module.scss";

export default function WishlistPage() {
    const {data: games = [], isLoading, error} = useGetGamesQuery()
    const wishlistIds = useAppSelector(selectWishlistIds)
    const dispatch = useAppDispatch()

    const wishlistGames = games.filter(game => wishlistIds.includes(game.id))

    function handleClearAll() {
        if (window.confirm('Xóa toàn bộ game khỏi Wishlist?')) {
            dispatch(clearWishlist())
        }
    }

    let content
    if (isLoading) {
        content = <p className={styles.status}>Đang tải danh sách...</p>
    } else if (error) {
        content = <p className={styles.status}>Không tải được danh sách game. Hãy kiểm tra pnpm api.</p>
    } else if (wishlistGames.length === 0) {
        content = (
            <div className={styles.empty}>
                <p className={styles.emptyText}>Bạn chưa thích game nào.</p>
                <Link to="/games" className={styles.emptyLink}>Xem danh sách game</Link>
            </div>
        )
    } else {
        content = (
            <div className={styles.grid}>
                {wishlistGames.map(game => (
                    <GameCard key={game.id} game={game}/>
                ))}
            </div>
        )
    }

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div>
                        <h1 className={styles.title}>Wishlist</h1>
                        <p className={styles.summary}>{wishlistGames.length} game đã thích</p>
                    </div>
                    {wishlistIds.length > 0 && (
                        <button type="button" className={styles.clearButton} onClick={handleClearAll}>
                            Xóa hết
                        </button>
                    )}
                </header>

                {content}
            </div>
        </div>
    )
}