import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { WishlistIconComponent } from '../wishlist-icon/wishlist-icon.component';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, TranslatePipe, RouterLink, ConvertPricePipe, WishlistIconComponent],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product: Product = {} as Product;
  toastr = inject(ToastrService);
  currency$ = inject(CurrencyConverterService).state$;
  private languageService = inject(LanguageService);

  get currentLang() {
    return this.languageService.lang();
  }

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

}