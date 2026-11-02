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
];
 