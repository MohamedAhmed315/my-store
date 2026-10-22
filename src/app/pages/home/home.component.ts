import { Component } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  selector: 'app-home',
  imports: [CommonModule, NgxPaginationModule, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  productsList: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 8;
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
