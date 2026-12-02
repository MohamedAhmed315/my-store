import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { CartItem, Product } from '../models/product.model';
import { AuthenticationService } from './authentication.service';

@Injectable({
    providedIn: 'root'
})
export class WishlistService {
    private authService = inject(AuthenticationService);

    private _wishlist = signal<CartItem[]>([]);
    readonly wishlist = this._wishlist.asReadonly();
    readonly wishlistCount = computed(() => this._wishlist().length);

    constructor() {
        effect(() => {
            const user = this.authService.currentUser();
            const key = user ? `wishlist_user_${user.id}` : 'wishlist_guest';
            this._wishlist.set(this.loadFromStorage(key));
        });
    }

    isInWishlist(productId: number): boolean {
        return this._wishlist().some(p => p.id === productId);
    }

    toggleWishlist(product: CartItem) {
        const current = this._wishlist();
        const exists = current.some(p => p.id === product.id);

        let updated;
        if (exists) {
            updated = current.filter(p => p.id !== product.id);
        } else {
            updated = [...current, product];
        }

        this._wishlist.set(updated);
        this.saveToStorage(updated);
    }

    removeFromWishlist(productId: number) {
        const updated = this._wishlist().filter(p => p.id !== productId);
        this._wishlist.set(updated);
        this.saveToStorage(updated);
    }

    clearWishlist() {
        this._wishlist.set([]);
        this.saveToStorage([]);
    }

    // Helper to get the correct storage key
    private getStorageKey(): string {
        const user = this.authService.currentUser();
        return user ? `wishlist_user_${user.id}` : 'wishlist_guest';
    }

    private loadFromStorage(key: string): CartItem[] {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    private saveToStorage(items: Product[]) {
        const key = this.getStorageKey();
        localStorage.setItem(key, JSON.stringify(items));
    }
}