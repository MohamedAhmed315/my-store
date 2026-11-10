import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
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
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile.component').then((c) => c.ProfileComponent)
    }
];
