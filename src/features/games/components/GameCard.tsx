import {Heart, ShoppingCart, Star} from "lucide-react";
import {Link} from "react-router-dom";
import type {Game} from "../types/game.types.ts";
import {formatCurrency} from "../../../utils/formatCurrency.ts";
import {useAppDispatch, useAppSelector} from "../../../store/hooks.ts";
import {selectIsWishlisted, toggleWishlist} from "../../wishlist/slices/wishlistSlice.ts";
import {addToCart} from "../../cart";
import styles from "./GameCard.module.scss";

type Props = {
    game: Game;
}

export default function GameCard({game}: Props) {
    const dispatch = useAppDispatch()
    const isWishlisted = useAppSelector(selectIsWishlisted(game.id))
    const isInCart = useAppSelector(state => state.cart.items.some(item => item.id === game.id))
    const hasDiscount = game.originalPrice > game.price
    const discountPercent = hasDiscount
        ? Math.round((1 - game.price / game.originalPrice) * 100)
        : 0

    function handleToggle() {
        dispatch(toggleWishlist(game.id))
    }

    function handleAddToCart() {
        dispatch(addToCart({
            id: game.id,
            title: game.title,
            developer: game.developer,
            cover: game.cover,
            price: game.price,
            originalPrice: game.originalPrice,
        }))
    }

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                <Link to={`/games/${game.id}`} className={styles.coverLink}>
                    <img className={styles.cover} src={game.cover} alt={game.title} loading="lazy"/>
                </Link>

                <button
                    type="button"
                    className={isWishlisted
                        ? `${styles.wishlistButton} ${styles.wishlistActive}`
                        : styles.wishlistButton}
                    onClick={handleToggle}
                    aria-label={isWishlisted ? 'Bỏ khỏi Wishlist' : 'Thêm vào Wishlist'}
                    aria-pressed={isWishlisted}
                >
                    <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'}/>
                </button>
            </div>

            <div className={styles.body}>
                <h2 className={styles.title}>
                    <Link to={`/games/${game.id}`} className={styles.titleLink}>{game.title}</Link>
                </h2>
                <p className={styles.genres}>{game.genres.join(' · ')}</p>
                <p className={styles.rating}>
                    <Star size={14} className={styles.star}/>
                    {game.rating} ({game.reviewCount.toLocaleString('vi-VN')} đánh giá)
                </p>

                <div className={styles.footer}>
                    <div className={styles.prices}>
                        {hasDiscount && (
                            <span className={styles.oldPriceRow}>
                                <s className={styles.oldPrice}>{formatCurrency(game.originalPrice)}</s>
                                <span className={styles.discount}>-{discountPercent}%</span>
                            </span>
                        )}
                        <span className={styles.price}>{formatCurrency(game.price)}</span>
                    </div>

                    <button
                        type="button"
                        className={styles.cartButton}
                        aria-label={isInCart ? 'Đã có trong giỏ hàng' : 'Thêm vào giỏ hàng'}
                        disabled={isInCart}
                        onClick={handleAddToCart}
                    >
                        <ShoppingCart size={18}/>
                    </button>
                </div>
            </div>
        </article>
    )
}