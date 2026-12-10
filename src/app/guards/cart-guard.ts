import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { CartService } from '../services/cart.service';

export const cartGuard: CanActivateFn = () => {
    const cartService = inject(CartService);
    const router = inject(Router);

    return cartService.publicCartItems().length > 0
        ? true
        : router.createUrlTree(['/cart']);
};