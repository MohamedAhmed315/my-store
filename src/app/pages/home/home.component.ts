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
import { ProductsService } from '../../services/products.service';
import { Subscription } from 'rxjs';
import { NgxPaginationModule } from 'ngx-pagination';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner.component';

@Component({
  selector: 'app-home',
  imports: [NgxPaginationModule, ProductCardComponent, TranslatePipe, HeroBannerComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('swiperContainer') swiperContainers!: QueryList<ElementRef>;

  productsList: Product[] = [];
  smartphonesList: Product[] = [];
  fragrancesList: Product[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 12;
  currentLang: string = 'en';

  private subscription = new Subscription();
  private swiperInstances: Swiper[] = [];

  swiperConfig = {
    modules: [Navigation, Pagination, Autoplay],
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
      delay: 5000,
      disableOnInteraction: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      640: { slidesPerView: 2, spaceBetween: 20 },
      768: { slidesPerView: 3, spaceBetween: 30 },
      1024: { slidesPerView: 3, spaceBetween: 40 },
      1280: { slidesPerView: 5, spaceBetween: 20 }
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

    // Get products
    this.subscription.add(
      this.productsService.getProducts().subscribe((response: any) => {
        this.productsList = response.products;
      })
    );

    // Get smartphones
    this.subscription.add(
      this.productsService.getProductsByCategory('smartphones').subscribe((response: any) => {
        this.smartphonesList = response.products.slice(0, 8);
      })
    );

    // Get fragrances
    this.subscription.add(
      this.productsService.getProductsByCategory('fragrances').subscribe((response: any) => {
        this.fragrancesList = response.products.slice(0, 8);
      })
    );
  }

  ngAfterViewInit() {
    this.swiperInstances = Array.from(
      document.querySelectorAll<HTMLElement>('.swiper-container')
    ).map(el => new Swiper(el, this.swiperConfig));
    this.updateSwiperDirection(this.currentLang === 'ar' ? 'rtl' : 'ltr');
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.swiperInstances.forEach(s => s.destroy(true, true));
    this.swiperInstances = [];
  }

  private updateSwiperDirection(dir: 'rtl' | 'ltr'): void {
    this.swiperInstances.forEach((swiper, i) => {
      try {
        swiper.changeLanguageDirection(dir);
      } catch (err) {
        swiper.destroy(true, true);
        const el = document.querySelectorAll<HTMLElement>('.swiper-container')[i];
        if (el) {
          this.swiperInstances[i] = new Swiper(el, this.swiperConfig);
          this.swiperInstances[i].changeLanguageDirection(dir);
        }
      }
    });
  }
}