import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ExchangeRateResponse {
  date: string;
  [baseCurrency: string]: any;
}

@Injectable({
  providedIn: 'root'
})
export class CurrencyConverterService {
  private http = inject(HttpClient);
  private apiUrl = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies';
  private selectedCurrencySource = new BehaviorSubject<string>('usd');
  currentCurrency$ = this.selectedCurrencySource.asObservable();

  constructor() { }

  changeCurrency(currency: string) {
    this.selectedCurrencySource.next(currency);
  }
  
  getRates(baseCurrency: string): Observable<ExchangeRateResponse> {
    const url = `${this.apiUrl}/${baseCurrency.toLowerCase()}.json`;
    return this.http.get<ExchangeRateResponse>(url);
  }

  convert(amount: number, from: string, to: string): Observable<number> {
    return new Observable<number>((observer) => {
      this.getRates(from).subscribe({
        next: (data) => {
          const rate = data[from.toLowerCase()]?.[to.toLowerCase()];
          if (rate) {
            observer.next(amount * rate);
            observer.complete();
          } else {
            observer.error('Rate not found for ' + to);
          }
        },
        error: (err) => observer.error(err)
      });
    });
  }
}
