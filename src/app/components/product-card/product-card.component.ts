import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { RouterLink, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../services/wishlist.service';
import { AuthenticationService } from '../../services/authentication.service';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, TranslatePipe, RouterLink, ConvertPricePipe],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product: Product = {} as Product;
  toastr = inject(ToastrService);
  currency$ = inject(CurrencyConverterService).state$;
  wishlistService = inject(WishlistService);
  private router = inject(Router);
  private authService = inject(AuthenticationService);
  private translate = inject(TranslateService);
  currentLang: string = 'en';

  addToCart(product: Product) {
    console.log(`Adding product ${product.title} to cart.`);
    this.showSuccessToast();
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        `المنتج ${this.product.id} تمت إضافته إلى السلة بنجاح!` :
        `Product ${this.product.id} added to cart successfully!`, '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }

  handleWishlistClick() {
    // 1. Check if user is logged in
    if (!this.authService.isLoggedIn()) {
      this.toastr.info(this.translate.instant('please-login-first'), '', {
        timeOut: 2000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left'
      });
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1000);

      return;
    }

    // 2. Toggle the wishlist
    const isCurrentlyInWishlist = this.wishlistService.isInWishlist(this.product.id);
    this.wishlistService.toggleWishlist(this.product);

    // 3. Optional: Show a toast feedback
    const message = isCurrentlyInWishlist
      ? this.translate.instant('removed-from-wishlist')
      : this.translate.instant('added-to-wishlist');

    this.toastr.info(message, '', {
      timeOut: 2000,
      positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left'
    });
  }
}