import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { AsyncPipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';

@Component({
  imports: [ProductCardComponent, ConvertPricePipe, AsyncPipe, TranslatePipe, RouterLink],
  selector: 'app-shopping-cart',
  host: { class: 'flex flex-col flex-grow w-full' },
  styleUrl: './shopping-cart.component.scss',
  templateUrl: './shopping-cart.component.html',
})
export class ShoppingCartComponent {
  private cartService = inject(CartService);
  currency$ = inject(CurrencyConverterService).state$;
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  isClearCartModalOpen = signal(false);

  cartItems = this.cartService.publicCartItems;
  totalPrice = this.cartService.totalPrice;
  totalItemsCount = this.cartService.cartCount;



  get currentLang() {
    return this.languageService.lang();
  }

  openModal() {
    this.isClearCartModalOpen.set(true);
  }

  closeModal() {
    this.isClearCartModalOpen.set(false);
  }

  confirmClearCart() {
    this.cartService.clearCart();
    this.showSuccessToast();
    this.closeModal();
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        'تمت الإزالة بنجاح!' :
        'Cleared successfully!', '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }
}
