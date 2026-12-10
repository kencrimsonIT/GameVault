import {createBrowserRouter} from 'react-router-dom'
import AuthPage from '../features/auth/pages/AuthPage'
import AuthCallbackPage from '../features/auth/pages/AuthCallbackPage'
import ForgotPasswordPage from '../features/auth/pages/ForgotPasswordPage'
import ResetPasswordPage from '../features/auth/pages/ResetPasswordPage'
import RequireAuth from '../features/auth/components/RequireAuth'
import {CartPage} from '../features/cart'
import {ProfilePage} from '../features/profile'
import AuthLayout from '../layouts/AuthLayout'
import MainLayout from '../layouts/MainLayout'
import ForbiddenPage from '../pages/ForbiddenPage'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import GameListPage from '../features/games/pages/GameListPage'
import GameDetailPage from '../features/games/pages/GameDetailPage'
import WishlistPage from '../features/wishlist/pages/WishlistPage'
import {CheckoutPage} from '../features/checkout'
import CheckoutLayout from '../layouts/CheckoutLayout'
import {OrderDetailPage} from '../features/orders'

export const router = createBrowserRouter([
    {
        element: <MainLayout/>,
        children: [
            {
                path: '/',
                element: <HomePage/>,
            },
            {
                path: '/games',
                element: <GameListPage/>,
            },
            {
                path: '/games/:id',
                element: <GameDetailPage/>,
            },
            {
                path: '/wishlist',
                element: <WishlistPage/>,
            },
            {
                path: '/cart',
                element: <CartPage/>,
            },
            {
                path: '/orders/:code',
                element: <OrderDetailPage/>,
            },
            {
                element: <RequireAuth/>,
                children: [
                    {
                        path: '/profile',
                        element: <ProfilePage/>,
                    },
                ],
            },
        ],
    },
    {
        element: <CheckoutLayout/>,
        children: [
            {
                path: '/checkout',
                element: <CheckoutPage/>,
            },
        ],
    },  
    {
        element: <AuthLayout/>,
        children: [
            {
                path: '/auth',
                element: <AuthPage/>,
            },
            {
                path: '/auth/callback',
                element: <AuthCallbackPage/>,
            },
            {
                path: '/auth/forgot-password',
                element: <ForgotPasswordPage/>,
            },
            {
                path: '/auth/reset-password',
                element: <ResetPasswordPage/>,
            },
        ],
    },
    {
        element: <RequireAuth/>,
        children: [
            {
                path: '/admin',
                element: <ForbiddenPage/>,
            },
        ],
    },
    {
        path: '*',
        element: <NotFoundPage/>,
    },
])