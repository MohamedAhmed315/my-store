import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private http = inject(HttpClient);
  private apiUrl = 'https://dummyjson.com';

  constructor() { }

  getProducts() {
    return this.http.get(`${this.apiUrl}/products`);
  }
}
