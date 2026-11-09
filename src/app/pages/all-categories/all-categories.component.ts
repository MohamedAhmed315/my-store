import { Component, inject } from '@angular/core';
import { ProductsService } from '../../services/products.service';
import { AsyncPipe, CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
// import { Category } from '../../models/category.model';

@Component({
  imports: [AsyncPipe, TranslatePipe, CommonModule, RouterLink],
  selector: 'app-all-categories',
  styleUrl: './all-categories.component.scss',
  templateUrl: './all-categories.component.html',
})
export class AllCategoriesComponent {
  categories$ = inject(ProductsService).getAllCategories();
  productsService = inject(ProductsService);
  categoriesWithCounts$ = this.productsService.getAllCategoriesWithCounts();
}
