import { Component, inject, Input } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { WishlistService } from '../../services/wishlist.service';
import { AuthenticationService } from '../../services/authentication.service';
import { Router } from '@angular/router';
import { CartItem, Product } from '../../models/product.model';

@Component({
  imports: [TranslatePipe],
  selector: 'app-wishlist-icon',
  styleUrl: './wishlist-icon.component.scss',
  templateUrl: './wishlist-icon.component.html',
})
export class WishlistIconComponent {
  @Input() product: CartItem = {} as CartItem;

  wishlistService = inject(WishlistService);
  private languageService = inject(LanguageService);
  private translate = inject(TranslateService);
  private authService = inject(AuthenticationService);
  toastr = inject(ToastrService);
  private router = inject(Router);

  get currentLang() {
    return this.languageService.lang();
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

    // 3. Show a toast feedback
    const message = isCurrentlyInWishlist
      ? this.translate.instant('removed-from-wishlist')
      : this.translate.instant('added-to-wishlist');

    this.toastr.info(message, '', {
      timeOut: 2000,
      positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left'
    });
  }
}
