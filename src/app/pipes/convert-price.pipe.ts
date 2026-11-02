import { Pipe, PipeTransform } from '@angular/core';
import { CurrencyState } from '../models/currency.model';

@Pipe({ name: 'convertPrice', standalone: true })
export class ConvertPricePipe implements PipeTransform {
  transform(usdPrice: number, state: CurrencyState | null): string {
    if (!state) return '';

    const converted = (usdPrice * state.rate).toFixed(2);

    switch (state.currency) {
      case 'usd': return `$${converted}`;
      case 'egp': return `${converted} E£`;
      case 'sar': return `⃁${converted}`;
      default: return converted;
    }
  }
}