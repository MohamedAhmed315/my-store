import { Component, ChangeDetectionStrategy, ElementRef, QueryList, ViewChildren } from '@angular/core';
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

@Component({
  selector: 'app-home',
  imports: [NgxPaginationModule, ProductCardComponent, TranslatePipe],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  @ViewChildren('swiperContainer') swiperContainers!: QueryList<ElementRef>;

  productsList: Product[] = [];
  smartphonesList: Product[] = [];
  fragrancesList: Product[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 12;
  private swiperInstances: Swiper[] = [];
  private subscription = new Subscription();

  swiperConfig = {
    modules: [Navigation, Pagination, Autoplay],
    slidesPerView: 1,
    rewind: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: true,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
        spaceBetween: 20
      },
      768: {
        slidesPerView: 3,
        spaceBetween: 30
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 40
      },
      1280: {
        slidesPerView: 5,
        spaceBetween: 20
      }
    }
  };

  constructor(
    private productsService: ProductsService,
    private translateService: TranslateService
  ) { }

  ngOnInit() {
    this.subscription.add(
      this.translateService.onLangChange.subscribe(({ lang }) => {
        this.updateSwiperDirection(lang === 'ar' ? 'rtl' : 'ltr');
      })
    );

    // Get products
    this.subscription.add(
      this.productsService.getProducts().subscribe((response: any) => {
        this.productsList = response.products;
        console.log(this.productsList);
      })
    );

    // Get smartphones category
    this.subscription.add(
      this.productsService.getProductsByCategory('smartphones').subscribe((response: any) => {
        this.smartphonesList = response.products.slice(0, 8); // Limit to 8 products for the carousel
      })
    );

    // Get fragrances category
    this.subscription.add(
      this.productsService.getProductsByCategory('fragrances').subscribe((response: any) => {
        this.fragrancesList = response.products.slice(0, 8); // Limit to 8 products for the carousel
      })
    );
  }

  ngAfterViewInit() {
    this.swiperInstances = this.swiperContainers.map(
      ({ nativeElement }) => new Swiper(nativeElement, this.swiperConfig)
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.swiperInstances.forEach(swiper => swiper.destroy(true, true));
  }

  private updateSwiperDirection(direction: 'rtl' | 'ltr') {
    this.swiperInstances.forEach(swiper => swiper.changeLanguageDirection(direction));
  }
}
