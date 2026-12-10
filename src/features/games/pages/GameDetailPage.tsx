import {useEffect} from "react";
import {Link, useParams} from "react-router-dom";
import {Heart, ShoppingCart, Star} from "lucide-react";
import {useGetGameByIdQuery} from "../api/gameApi.ts";
import GameGallery from "../components/GameGallery.tsx";
import GameRequirements from "../components/GameRequirements.tsx";
import RelatedGames from "../components/RelatedGames.tsx";
import {formatCurrency} from "../../../utils/formatCurrency.ts";
import {formatDate} from "../../../utils/formatDate.ts";
import {useAppDispatch, useAppSelector} from "../../../store/hooks.ts";
import {selectIsWishlisted, toggleWishlist} from "../../wishlist/slices/wishlistSlice.ts";
import {addToCart} from "../../cart";
import styles from "./GameDetailPage.module.scss";

export default function GameDetailPage() {
    const {id} = useParams()
    const gameId = Number(id)
    const isValidId = Number.isInteger(gameId) && gameId > 0

    const {data: game, isLoading, error} = useGetGameByIdQuery(gameId, {skip: !isValidId})
    const dispatch = useAppDispatch()
    const isWishlisted = useAppSelector(selectIsWishlisted(gameId))
    const isInCart = useAppSelector(state => state.cart.items.some(item => item.id === gameId))
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [gameId])

    if (isLoading) {
        return (
            <div className={styles.page}>
                <p className={styles.status}>Đang tải game...</p>
            </div>
        )
    }

    if (!isValidId || error || !game) {
        return (
            <div className={styles.page}>
                <p className={styles.status}>Không tìm thấy game này.</p>
                <Link to="/games" className={styles.backLink}>← Quay lại danh sách game</Link>
            </div>
        )
    }

    const hasDiscount = game.originalPrice > game.price
    const discountPercent = hasDiscount
        ? Math.round((1 - game.price / game.originalPrice) * 100)
        : 0

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <nav className={styles.breadcrumb} aria-label="Đường dẫn">
                    <Link to="/games">Games</Link>
                    <span>/</span>
                    <span>{game.title}</span>
                </nav>

                <div className={styles.top}>
                    <GameGallery key={game.id} images={game.screenshots} title={game.title}/>

                    <section className={styles.info}>
                        <h1 className={styles.title}>{game.title}</h1>
                        <p className={styles.genres}>{game.genres.join(' · ')}</p>
                        <p className={styles.rating}>
                            <Star size={16} className={styles.star}/>
                            {game.rating}/5 ({game.reviewCount.toLocaleString('vi-VN')} đánh giá)
                        </p>

                        <dl className={styles.meta}>
                            <div>
                                <dt>Nhà phát triển</dt>
                                <dd>{game.developer}</dd>
                            </div>
                            <div>
                                <dt>Ngày phát hành</dt>
                                <dd>{formatDate(game.releaseDate)}</dd>
                            </div>
                            <div>
                                <dt>Nền tảng</dt>
                                <dd>{game.platforms.join(', ')}</dd>
                            </div>
                            <div>
                                <dt>Tính năng</dt>
                                <dd>{game.features.join(', ')}</dd>
                            </div>
                        </dl>

                        <div className={styles.priceBox}>
                            {hasDiscount && (
                                <p className={styles.oldPriceRow}>
                                    <s>{formatCurrency(game.originalPrice)}</s>
                                    <span className={styles.discount}>-{discountPercent}%</span>
                                </p>
                            )}
                            <strong className={styles.price}>{formatCurrency(game.price)}</strong>
                        </div>

                        <button
                            type="button"
                            className={styles.primaryButton}
                            disabled={isInCart}
                            onClick={() => dispatch(addToCart({
                                id: game.id,
                                title: game.title,
                                developer: game.developer,
                                cover: game.cover,
                                price: game.price,
                                originalPrice: game.originalPrice,
                            }))}
                        >
                            <ShoppingCart size={18}/>
                            {isInCart ? 'Đã có trong giỏ hàng' : 'Thêm vào giỏ hàng'}
                        </button>

                        <button
                            type="button"
                            className={isWishlisted ? `${styles.secondaryButton} ${styles.active}` : styles.secondaryButton}
                            aria-pressed={isWishlisted}
                            onClick={() => dispatch(toggleWishlist(game.id))}
                        >
                            <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'}/>
                            {isWishlisted ? 'Đã có trong Wishlist' : 'Thêm vào Wishlist'}
                        </button>
                    </section>
                </div>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Giới thiệu</h2>
                    <p className={styles.description}>{game.description}</p>
                </section>

                <GameRequirements requirements={game.requirements}/>
                <RelatedGames game={game}/>
            </div>
        </div>
    )
}