import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject, of } from 'rxjs';

import { ProductCardComponent } from './product-card.component';
import { CurrencyConverterService } from '../../services/currency-converter.service';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;
  const selectedCurrency = new BehaviorSubject('usd');
  const currencyConverter = {
    currentCurrency$: selectedCurrency.asObservable(),
    getRates: jasmine.createSpy().and.returnValue(of({ usd: { egp: 50 } }))
  };

  beforeEach(async () => {
    selectedCurrency.next('usd');
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [
        { provide: CurrencyConverterService, useValue: currencyConverter }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', {
      id: 1,
      title: 'Test product',
      thumbnail: '',
      price: 10,
      discountPercentage: 0,
      rating: 5
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('updates the displayed price when the selected currency changes', () => {
    selectedCurrency.next('egp');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('500.00 E£');
  });

  it('does not display an incorrect conversion when the rate is unavailable', () => {
    spyOn(console, 'error');
    currencyConverter.getRates.and.returnValue(of({ usd: {} }));
    selectedCurrency.next('egp');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('N/A');
    expect(console.error).toHaveBeenCalled();

    selectedCurrency.next('usd');
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('$10.00');
  });
});
