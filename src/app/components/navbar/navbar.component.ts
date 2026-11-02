import { Component, ElementRef, HostListener, inject, ChangeDetectionStrategy } from '@angular/core';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { TopOfferBarComponent } from '../top-offer-bar/top-offer-bar.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TranslatePipe, CommonModule, TopOfferBarComponent, RouterLink],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isDropdownOpen = false;
  isMobileMenuOpen = false;
  currentLang: string = 'en';
  activeCurrency: string = 'usd';
  offerEndDate: Date = new Date('2027-12-31T23:59:59');
  offerMessageEN: string = 'Get 20% off on all products!';
  offerMessageAR: string = 'احصل على خصم 20% على جميع المنتجات!';

  private currencyConverter = inject(CurrencyConverterService);
  private eRef = inject(ElementRef);
  private translate = inject(TranslateService);

  constructor() {
    const browserLang = this.translate.getBrowserLang() || 'en';
    this.translate.use(browserLang);
    this.currentLang = browserLang;
    this.updateDirection(browserLang);
  }

  switchLanguage(lang: string) {
    this.translate.use(lang);
    this.currentLang = lang;
    this.updateDirection(lang);
  }

  private updateDirection(lang: string) {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
  }

  selectCurrency(currency: string) {
    this.currencyConverter.changeCurrency(currency);
    this.isDropdownOpen = false;
    this.activeCurrency = currency;
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  // Hide dropdown menu when clicking outside
  @HostListener('document:click', ['$event'])
  clickout(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen = false;
    }
  }
}