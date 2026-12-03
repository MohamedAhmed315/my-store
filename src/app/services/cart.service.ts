import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { CartItem, Product } from '../models/product.model';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from './language-service.service';
import { AuthenticationService } from './authentication.service';

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = signal<CartItem[]>([]);
    readonly publicCartItems = this.cartItems.asReadonly();
    readonly cartCount = computed(() =>
        this.cartItems().reduce((count, item) => count + (Number(item.quantity) || 1), 0)
    );

    readonly cartPrice = computed(() => {
        return this.cartItems().reduce(
            (total, product) => total + product.price * (Number(product.quantity) || 1), 0);
    });

    readonly cartPriceAfterDiscount = computed(() =>
        this.cartItems().reduce((total, product) => {
            const discount = product.discountPercentage ?? 0;
            const discountedPrice = product.price * (1 - discount / 100);
            return total + discountedPrice * (Number(product.quantity) || 1);
        }, 0)
    );

    readonly totalSavings = computed(() => this.cartPrice() - this.cartPriceAfterDiscount());

    toastr = inject(ToastrService);
    private languageService = inject(LanguageService);
    private authService = inject(AuthenticationService);

    constructor() {
        effect(() => {
            const user = this.authService.currentUser();
            const key = user ? `cart_user_${user.id}` : 'cart_guest';
            this.cartItems.set(this.loadFromStorage(key));
        });
    }

    get currentLang() {
        return this.languageService.lang();
    }

    addToCart(product: CartItem) {
        if (this.cartItems().some(p => p.id === product.id)) {
            // Prevent duplicates
            this.toastr.info(
                this.currentLang === 'ar' ?
                    `هذا المنتج موجود بالفعل في عربة التسوق!` :
                    `This product is already in the shopping cart!`, '',
                {
                    timeOut: 3000,
                    positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
                    closeButton: true,
                });
            return;
        }
        this.cartItems.update(items => [...items, product]);
        this.saveToStorage();

        this.toastr.success(
            this.currentLang === 'ar' ?
                `تمت إضافة ${product.title} إلى عربة التسوق!` :
                `${product.title} added to the shopping cart!`, '',
            {
                timeOut: 3000,
                positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
                closeButton: true,
            });
    }

    updateQuantity(productId: Product['id'], quantity: number) {
        if (quantity < 1) return;
        this.cartItems.update(items =>
            items.map(item => item.id === productId ? { ...item, quantity } : item)
        );
        this.saveToStorage();
    }

    removeFromCart(productId: Product['id']) {
        this.cartItems.update(items => items.filter(item => item.id !== productId));
        this.saveToStorage();
    }

    clearCart() {
        this.cartItems.set([]);
        this.saveToStorage();
    }

    // Helper to get the correct storage key
    private getStorageKey(): string {
        const user = this.authService.currentUser();
        return user ? `cart_user_${user.id}` : 'cart_guest';
    }

    private loadFromStorage(key: string): CartItem[] {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    private saveToStorage() {
        localStorage.setItem(this.getStorageKey(), JSON.stringify(this.cartItems()));
    }
}
