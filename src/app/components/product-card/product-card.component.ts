import { Component, Input, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { CartItem, Product } from '../../models/product.model';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { WishlistIconComponent } from '../wishlist-icon/wishlist-icon.component';
import { AddToCartButtonComponent } from '../add-to-cart-button/add-to-cart-button.component';
import { ProductQuantityComponent } from '../product-quantity/product-quantity.component';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, TranslatePipe, RouterLink, ConvertPricePipe, WishlistIconComponent, AddToCartButtonComponent, ProductQuantityComponent],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input({ required: true }) product!: CartItem;
  @Input() isCartView: boolean = false;

  // Display rounded discount in the ribbon
  discountRibbon = computed(() => Math.floor(this.product.discountPercentage ?? 0));

  toastr = inject(ToastrService);
  cart = inject(CartService);
  currency$ = inject(CurrencyConverterService).state$;
  private languageService = inject(LanguageService);

  get currentLang() {
    return this.languageService.lang();
  }
}