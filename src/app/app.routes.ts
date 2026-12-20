import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { cartGuard } from './guards/cart-guard';

export const routes: Routes = [
    {
        path: '',
        data: { noPadding: true },
        loadComponent: () => import('./pages/home/home.component').then((c) => c.HomeComponent)
    },
    {
        path: 'product/:id',
        loadComponent: () => import('./pages/product-details/product-details.component').then((c) => c.ProductDetailsComponent)
    },
    {
        path: 'categories',
        loadComponent: () => import('./pages/all-categories/all-categories.component').then((c) => c.AllCategoriesComponent)
    },
    {
        path: 'category/:category',
        loadComponent: () => import('./pages/product-list/product-list.component').then((c) => c.ProductListComponent)
    },
    {
        path: 'login',
        loadComponent: () => import('./pages/auth/auth.component').then((c) => c.AuthComponent)
    },
    {
        path: 'sign-up',
        loadComponent: () => import('./pages/sign-up/sign-up.component').then((c) => c.SignUpComponent)
    },
    {
        path: 'contact-us',
        loadComponent: () => import('./pages/contact-us/contact-us.component').then((c) => c.ContactUsComponent)
    },
    {
        path: 'privacy-policy',
        loadComponent: () => import('./pages/privacy-policy/privacy-policy.component').then((c) => c.PrivacyPolicyComponent)
    },
    {
        path: 'terms-of-service',
        loadComponent: () => import('./pages/terms-of-service/terms-of-service.component').then((c) => c.TermsOfServiceComponent)
    },
    {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then((c) => c.ProfileComponent), canActivate: [authGuard]
    },
    {
        path: 'wishlist',
        loadComponent: () => import('./pages/wishlist/wishlist.component').then((c) => c.WishlistComponent), canActivate: [authGuard]
    },
    {
        path: 'cart',
        loadComponent: () => import('./pages/shopping-cart/shopping-cart.component').then((c) => c.ShoppingCartComponent), canActivate: [authGuard]
    },
    {
        path: 'checkout',
        loadComponent: () => import('./pages/checkout/checkout.component').then((c) => c.CheckoutComponent), canActivate: [authGuard, cartGuard]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
