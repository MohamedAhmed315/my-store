import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  BehaviorSubject,
  Observable,
  catchError,
  distinctUntilChanged,
  map,
  of,
  shareReplay,
  switchMap,
} from 'rxjs';
import { CurrencyState } from '../models/currency.model';

interface ExchangeRateResponse {
  date: string;
  [baseCurrency: string]: any;
}

@Injectable({
  providedIn: 'root',
})
export class CurrencyConverterService {
  private http = inject(HttpClient);
  private apiUrl =
    'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies';

  private selectedCurrency = new BehaviorSubject<string>('usd');

  readonly state$: Observable<CurrencyState> = this.selectedCurrency.pipe(
    map((c) => c.toLowerCase()),
    distinctUntilChanged(),
    switchMap((currency) => {
      if (currency === 'usd') {
        return of<CurrencyState>({ currency, rate: 1, available: true });
      }

      return this.getRates('usd').pipe(
        map((data) => {
          const rate = data['usd']?.[currency];
          if (typeof rate !== 'number' || !Number.isFinite(rate) || rate <= 0) {
            throw new Error(`Rate not found for ${currency}`);
          }
          return { currency, rate, available: true } as CurrencyState;
        }),
        catchError((error) => {
          console.error(`Unable to load exchange rate for ${currency}`, error);
          return of<CurrencyState>({ currency, rate: 1, available: false });
        })
      );
    }),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  changeCurrency(currency: string) {
    this.selectedCurrency.next(currency);
  }

  private getRates(baseCurrency: string): Observable<ExchangeRateResponse> {
    const url = `${this.apiUrl}/${baseCurrency.toLowerCase()}.json`;
    return this.http.get<ExchangeRateResponse>(url);
  }
}