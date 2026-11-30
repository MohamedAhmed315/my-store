import { Component, inject, signal } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';

@Component({
  imports: [ProductCardComponent, CommonModule, TranslatePipe],
  selector: 'app-wishlist',
  host: { class: 'flex flex-col flex-grow w-full' },
  styleUrl: './wishlist.component.scss',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent {
  wishlistService = inject(WishlistService);
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  isClearWishlistModalOpen = signal(false);

  get currentLang() {
    return this.languageService.lang();
  }

  ngOnInit() {
    console.log('Current Wishlist:', this.wishlistService.wishlist());
  }

  openModal() {
    this.isClearWishlistModalOpen.set(true);
  }

  closeModal() {
    this.isClearWishlistModalOpen.set(false);
  }

  confirmClearWishlist() {
    this.wishlistService.clearWishlist();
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
