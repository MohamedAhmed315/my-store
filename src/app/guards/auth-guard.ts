import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../services/authentication.service';

export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthenticationService);
    const router = inject(Router);

    // Check if the user is logged in using the signal
    if (authService.isLoggedIn()) {
        return true; // Allow navigation
    }

    // If not logged in, redirect to login page.
    return router.createUrlTree(['/login'], {
        queryParams: { returnUrl: state.url }
    });
};