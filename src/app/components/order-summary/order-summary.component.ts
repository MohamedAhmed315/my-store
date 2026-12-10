import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { TranslatePipe } from '@ngx-translate/core';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ConvertPricePipe, AsyncPipe, TranslatePipe, RouterLink],
  selector: 'app-order-summary',
  styleUrl: './order-summary.component.scss',
  templateUrl: './order-summary.component.html',
})
export class OrderSummaryComponent {
  @Input({ required: true }) cartPrice: number = 0;
  @Input({ required: true }) cartCount: number = 0;
  @Input({ required: true }) cartPriceAfterDiscount: number = 0;
  @Input({ required: true }) totalSavings: number = 0;
  @Input() isCheckoutView: boolean = false;
  deliveryFees = 100;

  currency$ = inject(CurrencyConverterService).state$;
}
