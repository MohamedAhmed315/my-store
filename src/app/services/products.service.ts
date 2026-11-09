import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin, map, Observable, switchMap } from 'rxjs';
import { Product, ProductListResponse } from '../models/product.model';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com';

  constructor() { }

  getProducts(): Observable<[]> {
    return this.http.get<[]>(`${this.apiUrl}/products`);
  }

  getProductsByCategory(category: string): Observable<ProductListResponse> {
    return this.http.get<ProductListResponse>(
      `${this.apiUrl}/products/category/${(category)}`
    );
  }

  getAllCategoriesWithCounts(): Observable<Category[]> {
    return this.getAllCategories().pipe(
      switchMap((categories: Category[]) => {
        // Fetch the full product list for each category (no limit param)
        const requests = categories.map(category =>
          this.http.get<any>(`${this.apiUrl}/products/category/${category.slug}`)
        );

        return forkJoin(requests).pipe(
          map(responses => {
            return categories.map((category, index) => ({
              name: category.name,
              slug: category.slug,
              // The API returns the full array, so we count it here
              count: responses[index].products.length
            }));
          })
        );
      })
    );
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  getAllCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/products/categories`);
  }
}
