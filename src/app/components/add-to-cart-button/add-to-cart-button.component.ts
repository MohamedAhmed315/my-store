import { Component, inject, Input, OnChanges } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { CartItem, Product } from '../../models/product.model';
import { LanguageService } from '../../services/language-service.service';
import { CartService } from '../../services/cart.service';
import { AuthenticationService } from '../../services/authentication.service';
import { Router } from '@angular/router';

@Component({
  imports: [TranslatePipe],
  selector: 'app-add-to-cart-button',
  styleUrl: './add-to-cart-button.component.scss',
  templateUrl: './add-to-cart-button.component.html',
})
export class AddToCartButtonComponent {
  @Input() product: CartItem = {} as CartItem;
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  cartService = inject(CartService);
  private authService = inject(AuthenticationService);
  private router = inject(Router);

  readonly isLoggedIn = this.authService.isLoggedIn;

  get currentLang() {
    return this.languageService.lang();
  }

  addToCart() {
    if (this.isLoggedIn()) {
      this.cartService.addToCart(this.product);
    } else {
      this.toastr.info(
        this.currentLang === 'ar' ?
          `يجب تسجيل الدخول أولاً قبل إضافة المنتجات إلى عربة التسوق!` :
          `You must login first before adding products to the shopping cart!`, '',
        {
          timeOut: 3000,
          positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
          closeButton: true,
        });
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1000);

    }
  }
}
