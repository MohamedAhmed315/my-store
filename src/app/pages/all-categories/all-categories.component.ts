import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';

type SortOption = 'name-asc' | 'name-desc' | 'count-desc' | 'count-asc';

@Component({
  imports: [TranslatePipe, RouterLink],
  selector: 'app-all-categories',
  styleUrl: './all-categories.component.scss',
  templateUrl: './all-categories.component.html',
})
export class AllCategoriesComponent {
  private productsService = inject(ProductsService);

  // undefined until the request emits, so the template can tell "loading" from "empty"
  private categories = toSignal(this.productsService.getAllCategoriesWithCounts());

  readonly sortOptions: { value: SortOption; label: string }[] = [
    { value: 'name-asc', label: 'sort-name-asc' },
    { value: 'name-desc', label: 'sort-name-desc' },
    { value: 'count-desc', label: 'sort-count-desc' },
    { value: 'count-asc', label: 'sort-count-asc' },
  ];

  readonly sort = signal<SortOption>('name-asc');

  readonly sortedCategories = computed(() => {
    const categories = this.categories();
    if (!categories) return undefined;

    const copy = [...categories]; // never mutate the source array
    switch (this.sort()) {
      case 'name-asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return copy.sort((a, b) => b.name.localeCompare(a.name));
      case 'count-desc':
        return copy.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
      case 'count-asc':
        return copy.sort((a, b) => a.count - b.count || a.name.localeCompare(b.name));
    }
  });

  onSortChange(value: string) {
    this.sort.set(value as SortOption);
  }
}