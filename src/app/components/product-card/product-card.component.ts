import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product.model';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, TranslatePipe, RouterLink, ConvertPricePipe],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-card.component.scss',
})
export class ProductCardComponent {
  @Input() product: Product = {} as Product;

  currency$ = inject(CurrencyConverterService).state$;

  addToCart(product: Product) {
    console.log(`Adding product ${product.title} to cart.`);
  }
}