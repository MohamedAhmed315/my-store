import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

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

  getProductsByCategory(category: string): Observable<[]> {
    return this.http.get<[]>(`${this.apiUrl}/products/category/${category}`);
  }

  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }
}
