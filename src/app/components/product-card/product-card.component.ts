import { Component, Input } from '@angular/core';
import { Subscription } from 'rxjs';
import { CurrencyConverterService } from '../../services/currency-converter.service';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() product: any;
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
}