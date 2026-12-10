import { Component, inject, output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { OrderSummaryComponent } from '../../components/order-summary/order-summary.component';
import { CartService } from '../../services/cart.service';
import { AsyncPipe, NgClass } from '@angular/common';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { ConvertPricePipe } from '../../pipes/convert-price.pipe';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthenticationService } from '../../services/authentication.service';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';

@Component({
  imports: [TranslatePipe, RouterLink, OrderSummaryComponent, ConvertPricePipe, AsyncPipe, ReactiveFormsModule, NgClass],
  selector: 'app-checkout',
  styleUrl: './checkout.component.scss',
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  private cartService = inject(CartService);
  currency$ = inject(CurrencyConverterService).state$;
  private authService = inject(AuthenticationService);
  readonly currentUser = this.authService.currentUser;
  private fb = inject(NonNullableFormBuilder);
  toastr = inject(ToastrService);
  private router = inject(Router);
  private languageService = inject(LanguageService);
  readonly checkout = output<ReturnType<typeof this.form.getRawValue>>();

  math: Math = Math;
  cartItems = this.cartService.publicCartItems;
  cartPrice = this.cartService.cartPrice;
  cartPriceAfterDiscount = this.cartService.cartPriceAfterDiscount;
  totalSavings = this.cartService.totalSavings;
  totalItemsCount = this.cartService.cartCount;

  constructor() {
    for (const field of this.groups.flatMap((g) => g.fields)) {
      if (field.disabled) {
        this.form.get(field.name)?.disable();
      }
    }
  }

  get currentLang() {
    return this.languageService.lang();
  }

  readonly form = this.fb.group({
    email: [this.currentUser()!.email, [Validators.required, Validators.email]],
    phone: [this.currentUser()!.phone, Validators.required],
    name: [this.currentUser()!.firstName + ' ' + this.currentUser()!.lastName, Validators.required],
    address: [this.currentUser()!.address.address, Validators.required],
    city: [this.currentUser()!.address.city, Validators.required],
    zip: [this.currentUser()!.address.postalCode, Validators.required],
    country: [this.currentUser()!.address.country, Validators.required],
    card: ['', [Validators.required, Validators.pattern(/^(\d ?){13,19}$/)]],
    exp: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/),]],
    cvc: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
  });

  readonly groups: {
    title: string;
    fields: { name: string; label: string; error: string; autocomplete: string; type?: string; half?: boolean, disabled?: boolean }[];
  }[] = [{
    title: 'contact', fields: [
      { name: 'email', label: 'email', type: 'email', autocomplete: 'email', error: 'email-error', disabled: true },
      { name: 'phone', label: 'phone', type: 'tel', autocomplete: 'tel', error: 'phone-error', disabled: true },
    ]
  },
  {
    title: 'shipping-address', fields: [
      { name: 'name', label: 'full-name', autocomplete: 'name', error: 'name-error', disabled: true },
      { name: 'address', label: 'street-address', autocomplete: 'street-address', error: 'address-error', disabled: true },
      { name: 'city', label: 'city', autocomplete: 'address-level2', error: 'city-error', half: true, disabled: true },
      { name: 'zip', label: 'postal-code', autocomplete: 'postal-code', error: 'postal-code-error', half: true, disabled: true },
      { name: 'country', label: 'country', autocomplete: 'country-name', error: 'country-error', disabled: true },
    ]
  },
  {
    title: 'payment', fields: [
      { name: 'card', label: 'card-number', autocomplete: 'cc-number', error: 'card-error' },
      { name: 'exp', label: 'expiry', autocomplete: 'cc-exp', error: 'expiry-error', half: true },
      { name: 'cvc', label: 'cvc', autocomplete: 'cc-csc', error: 'cvc-error', half: true },
    ]
  },
    ];

  invalid(name: string): boolean {
    const control = this.form.get(name)!;
    return control.touched && control.invalid;
  }

  enableField(field: { name: string; disabled?: boolean }): void {
    field.disabled = false;
    this.form.get(field.name)?.enable();
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.checkout.emit(this.form.getRawValue());
    this.cartService.clearCart();
    this.showSuccessToast();
    setTimeout(() => {
      this.router.navigate(['/']);
    }, 1000);
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        'تم تأكيد الطلب بنجاح!' :
        'Order confirmed successfully!', '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }
}
