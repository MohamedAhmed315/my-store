import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-product-card',
  imports: [CommonModule, TranslatePipe],
  templateUrl: './product-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() product: Product = {} as Product;
  selectedCurrency: string = 'usd';
  currentRate: number = 1;
  currencyIcon: string = "$"
  private subscription = new Subscription();

  constructor(private currencyConverter: CurrencyConverterService) { }

  ngOnInit() {
    // Convert price currency
    this.subscription.add(
      this.currencyConverter.currentCurrency$.subscribe((currency: string) => {
        this.selectedCurrency = currency;

        if (currency === 'usd') {
          this.currentRate = 1;
        } else {
          this.subscription.add(
            this.currencyConverter.getRates('usd').subscribe(data => {
              const rate = data['usd']?.[currency.toLowerCase()];
              if (rate) {
                this.currentRate = rate;
              } else {
                console.error(`Rate not found for ${currency}`);
                this.currentRate = 1;
              }
            })
          );
        }
      })
    );
  }

  getConvertedPrice(usdPrice: number): string {
    const converted = usdPrice * this.currentRate;

    switch (this.selectedCurrency) {
      case 'usd':
        this.currencyIcon = '$';
        return `${this.currencyIcon}${converted.toFixed(2)}`;

      case 'egp':
        this.currencyIcon = 'E£';
        return `${converted.toFixed(2)} ${this.currencyIcon}`;

      case 'sar':
        this.currencyIcon = '⃁';
        return `${this.currencyIcon}${converted.toFixed(2)}`;

      default:
        return `${converted.toFixed(2)}`;
    }
  }

  addToCart(product: Product) {
    // Implement the logic to add the product to the cart
    console.log(`Adding product ${product.title} to cart.`);
  }
}