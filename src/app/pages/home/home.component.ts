import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Subscription } from 'rxjs';

import { NgxPaginationModule } from 'ngx-pagination';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  imports: [NgxPaginationModule, ProductCardComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  productsList: Product[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 12;
  private subscription = new Subscription();

  constructor(private productsService: ProductsService) { }

  ngOnInit() {
    // Get products
    this.subscription.add(
      this.productsService.getProducts().subscribe((response: any) => {
        this.productsList = response.products;
        console.log(this.productsList);
      })
    );

  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
