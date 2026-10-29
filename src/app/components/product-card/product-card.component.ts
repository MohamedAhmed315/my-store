import { Component, Input, ChangeDetectionStrategy, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { catchError, distinctUntilChanged, map, of, Subscription, switchMap, tap } from 'rxjs';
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
export class ProductCardComponent implements OnDestroy {
  @Input() product: Product = {} as Product;
  selectedCurrency: string = 'usd';
  currentRate: number = 1;
  currencyIcon: string = "$"
  rateAvailable = true;
  private subscription = new Subscription();

  constructor(
    private currencyConverter: CurrencyConverterService,
    private changeDetector: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.subscription.add(
      this.currencyConverter.currentCurrency$.pipe(
        distinctUntilChanged(),
        tap(currency => {
          this.selectedCurrency = currency;
          this.rateAvailable = currency === 'usd';
          this.changeDetector.markForCheck();
        }),
        switchMap(currency => {
          if (currency === 'usd') {
            return of(1);
          }

          return this.currencyConverter.getRates('usd').pipe(
            map(data => {
              const rate = data['usd']?.[currency.toLowerCase()];
              if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) {
                throw new Error(`Rate not found for ${currency}`);
              }
              return rate;
            }),
            catchError(error => {
              console.error(`Unable to load exchange rate for ${currency}`, error);
              return of(null);
            })
          );
        })
      ).subscribe(rate => {
        this.rateAvailable = rate !== null;
        if (rate !== null) {
          this.currentRate = rate;
        }
        this.changeDetector.markForCheck();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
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