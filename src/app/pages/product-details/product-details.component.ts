import { Component, ElementRef, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import { ProductsService } from '../../services/products.service';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { signal } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../../models/product.model';
import { WishlistIconComponent } from '../../components/wishlist-icon/wishlist-icon.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [AsyncPipe, ConvertPricePipe, TranslatePipe, CommonModule, WishlistIconComponent],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss',
})
export class ProductDetailsComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);
  private translate = inject(TranslateService);
  private subscription = new Subscription();
  private swiper?: Swiper;
  currentLang = 'en';
  openAccordion = signal<string | null>(null);
  toastr = inject(ToastrService);

  currency$ = inject(CurrencyConverterService).state$;
  product$ = this.productsService.getProductById(
    this.route.snapshot.paramMap.get('id')!
  );

  @ViewChild('swiperEl')
  set swiperEl(ref: ElementRef<HTMLElement> | undefined) {
    this.swiper?.destroy(true, true);
    this.swiper = undefined;

    if (ref) {
      const el = ref.nativeElement;
      this.swiper = new Swiper(el, {
        modules: [Pagination],
        slidesPerView: 1,
        spaceBetween: 30,
        pagination: {
          el: el.querySelector<HTMLElement>('.swiper-pagination')!,
          clickable: true,
          dynamicBullets: true,
        },
      });
    }
  }

  ngOnInit() {
    this.currentLang = this.translate.currentLang() || 'en';

    this.subscription.add(
      this.translate.onLangChange.subscribe((e) => {
        this.currentLang = e.lang;
        this.swiper?.changeLanguageDirection(e.lang === 'ar' ? 'rtl' : 'ltr');
        this.swiper?.update();
      })
    );
  }

  toggle(section: string) {
    this.openAccordion.update((current) => (current === section ? null : section));
  }

  addToCart(product: Product) {
    console.log(`Adding product ${product.title} to cart.`);
    this.showSuccessToast(product.title);
  }

  showSuccessToast(productTitle: string) {
    this.toastr.success(
      this.currentLang === 'ar' ?
        `المنتج ${productTitle} تمت إضافته إلى السلة بنجاح!` :
        `Product ${productTitle} added to cart successfully!`, '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }

  scrollToReviews(event: Event) {
    event.preventDefault();
    document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.swiper?.destroy(true, true);
  }
}