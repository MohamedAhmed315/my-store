import { AsyncPipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { TranslatePipe } from '@ngx-translate/core';
import { CurrencyConverterService } from '../../services/currency-converter.service';

@Component({
  imports: [ConvertPricePipe, AsyncPipe, TranslatePipe],
  selector: 'app-order-summary',
  styleUrl: './order-summary.component.scss',
  templateUrl: './order-summary.component.html',
})
export class OrderSummaryComponent {
  @Input({ required: true }) cartPrice: number = 0;
  @Input({ required: true }) cartCount: number = 0;
  @Input({ required: true }) cartPriceAfterDiscount: number = 0;
  @Input({ required: true }) totalSavings: number = 0;
  deliveryFees = 100;

  currency$ = inject(CurrencyConverterService).state$;
}
