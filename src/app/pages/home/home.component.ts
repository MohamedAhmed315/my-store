import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  QueryList,
  ViewChildren,
  AfterViewInit,
  OnDestroy,
  OnInit
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { Subscription } from 'rxjs';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CartItem } from '../../models/product.model';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner.component';

interface HomeSection {
  slug: string | null; // null = no category page (e.g. "Top rated")
  titleKey: string;
  products: CartItem[];
}

@Component({
  selector: 'app-home',
  imports: [NgxPaginationModule, ProductCardComponent, TranslatePipe, HeroBannerComponent, RouterLink],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('swiperContainer') swiperContainers!: QueryList<ElementRef<HTMLElement>>;

  productsList: CartItem[] = [];
  currentLang: string = 'en';
  newsletterState: 'idle' | 'success' | 'error' = 'idle';
  shopAllLink = ['/categories'];
  categoryLink(slug: string) {
    return ['/category', slug];
  }

  features = [
    {
      titleKey: 'free_shipping',
      descKey: 'free_shipping_desc',
      iconPath: 'M3 7l9-4 9 4v10l-9 4-9-4V7z M3 7l9 4 9-4 M12 11v10'
    },
    {
      titleKey: 'secure_payment',
      descKey: 'secure_payment_desc',
      iconPath: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z M9 12l2 2 4-4'
    },
    {
      titleKey: 'easy_returns',
      descKey: 'easy_returns_desc',
      iconPath: 'M4 12a8 8 0 0 1 14-5.3 M20 4v4h-4 M20 12a8 8 0 0 1-14 5.3 M4 20v-4h4'
    },
    {
      titleKey: 'support_247',
      descKey: 'support_247_desc',
      iconPath: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'
    }
  ];

  categories = [
    { slug: 'smartphones', titleKey: 'smartphones', icon: '📱' },
    { slug: 'laptops', titleKey: 'laptops', icon: '💻' },
    { slug: 'fragrances', titleKey: 'fragrances', icon: '🌸' },
    { slug: 'skin-care', titleKey: 'skincare', icon: '🧴' },
    { slug: 'groceries', titleKey: 'groceries', icon: '🛒' },
    { slug: 'furniture', titleKey: 'furniture', icon: '🪑' }
  ];

  // Order here = order on the page. Add a line to add a new slider.
  sections: HomeSection[] = [
    { slug: null, titleKey: 'top_rated', products: [] },
    { slug: 'smartphones', titleKey: 'smartphones', products: [] },
    { slug: 'laptops', titleKey: 'laptops', products: [] },
    { slug: 'fragrances', titleKey: 'fragrances', products: [] },
    { slug: 'kitchen-accessories', titleKey: 'kitchen-accessories', products: [] }
  ];

  private subscription = new Subscription();
  private swiperInstances: Swiper[] = [];

  swiperConfig = {
    modules: [Navigation, Pagination, Autoplay],
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
      delay: 5000,
      disableOnInteraction: true,
    },
    pagination: {
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      768: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
      1280: { slidesPerView: 5 }
    }
  };

  constructor(
    private productsService: ProductsService,
    private translate: TranslateService
  ) { }

  ngOnInit() {
    this.currentLang = this.translate.currentLang() || 'en';

    // Detect language changes
    this.subscription.add(
      this.translate.onLangChange.subscribe(e => {
        this.currentLang = e.lang;
        this.updateSwiperDirection(e.lang === 'ar' ? 'rtl' : 'ltr');
      })
    );

    // All products, also used for the "Top rated" slider
    this.subscription.add(
      this.productsService.getProducts().subscribe((response: any) => {
        const products: any[] = response.products;
        this.productsList = products;
        this.sections[0].products = [...products]
          .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
          .slice(0, 8);
        this.refreshSwiper(0);
      })
    );

    // One request per category slider
    this.sections.forEach((section, index) => {
      if (!section.slug) return;
      this.subscription.add(
        this.productsService.getProductsByCategory(section.slug).subscribe((response: any) => {
          section.products = response.products.slice(0, 8);
          this.refreshSwiper(index);
        })
      );
    });
  }

  ngAfterViewInit() {
    this.swiperInstances = this.swiperContainers.map(ref => this.createSwiper(ref.nativeElement));
    this.updateSwiperDirection(this.currentLang === 'ar' ? 'rtl' : 'ltr');
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.swiperInstances.forEach(s => s.destroy(true, true));
    this.swiperInstances = [];
  }

  subscribe(email: string) {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    this.newsletterState = valid ? 'success' : 'error';
    // TODO: send the email to your backend when valid
  }

  private createSwiper(el: HTMLElement): Swiper {
    return new Swiper(el, {
      ...this.swiperConfig,
      pagination: {
        ...this.swiperConfig.pagination,
        el: el.querySelector<HTMLElement>('.swiper-pagination')
      }
    });
  }

  // Slides are added after the HTTP response, so Swiper must be told to re-measure
  private refreshSwiper(index: number): void {
    setTimeout(() => this.swiperInstances[index]?.update());
  }

  private updateSwiperDirection(dir: 'rtl' | 'ltr'): void {
    const containers = this.swiperContainers?.toArray() ?? [];
    this.swiperInstances.forEach((swiper, i) => {
      try {
        swiper.changeLanguageDirection(dir);
        swiper.update();
      } catch (err) {
        swiper.destroy(true, true);
        const el = containers[i]?.nativeElement;
        if (el) {
          this.swiperInstances[i] = this.createSwiper(el);
          this.swiperInstances[i].changeLanguageDirection(dir);
        }
      }
    });
  }
}