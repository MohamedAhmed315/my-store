import { AsyncPipe, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap, map } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [ProductCardComponent, AsyncPipe, TranslatePipe, TitleCasePipe, RouterLink],
  selector: 'app-product-list',
  styleUrl: './product-list.component.scss',
  templateUrl: './product-list.component.html',
})
export class ProductListComponent {
  private productsService = inject(ProductsService);
  private route = inject(ActivatedRoute);

  productList$ = this.route.paramMap.pipe(
    switchMap(params => {
      const category = params.get('category') || 'all';
      return this.productsService.getProductsByCategory(category);
    }),
    map(response => response.products)
  );

  categoryName$ = this.route.paramMap.pipe(
    map(params => {
      const category = params.get('category') || 'all-products';
      return category.replace(/-/g, ' ');
    })
  );
}