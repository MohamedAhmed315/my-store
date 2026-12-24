import { Component, ElementRef, HostListener, inject, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { CurrencyConverterService } from '../../services/currency-converter.service';
import { TopOfferBarComponent } from '../top-offer-bar/top-offer-bar.component';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { ThemeChangeComponent } from '../theme-change/theme-change.component';
import { AuthenticationService } from '../../services/authentication.service';
import { ShoppingCartIconComponent } from '../shopping-cart-icon/shopping-cart-icon.component';
import { OfferBarService } from '../../services/offer-bar.service';
import { SettingsService } from '../../services/settings.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TranslatePipe, CommonModule, TopOfferBarComponent, RouterLink, ThemeChangeComponent, ShoppingCartIconComponent],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnDestroy {
  isDropdownOpen = false;
  isMobileMenuOpen = false;
  activeCurrency: string = 'usd';
  offerEndDate: Date = new Date('2027-12-31T23:59:59');
  offerMessageEN: string = 'Get 20% off on all products!';
  offerMessageAR: string = 'احصل على خصم 20% على جميع المنتجات!';
  isResizing = false;
  private resizeTimer?: ReturnType<typeof setTimeout>;

  private currencyConverter = inject(CurrencyConverterService);
  private eRef = inject(ElementRef);
  private translate = inject(TranslateService);
  private document = inject(DOCUMENT);
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  private authService = inject(AuthenticationService);
  offerBarService = inject(OfferBarService);
  public settings = inject(SettingsService)

  readonly isLoggedIn = this.authService.isLoggedIn;
  readonly currentUser = this.authService.currentUser;

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    this.lockBodyScroll(this.isMobileMenuOpen);
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    this.lockBodyScroll(false);
  }

  // Prevent the page behind the offcanvas from scrolling
  private lockBodyScroll(lock: boolean) {
    this.document.body.classList.toggle('overflow-hidden', lock);
  }

  @HostListener('document:click', ['$event'])
  clickoutside(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isDropdownOpen = false;
      this.closeMobileMenu();
    }
  }

  // Close the offcanvas with the Escape key
  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isMobileMenuOpen) {
      this.closeMobileMenu();
    }
  }

  // If the window grows to desktop size, reset the offcanvas state
  @HostListener('window:resize')
  onResize() {
    this.isResizing = true;
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => (this.isResizing = false), 150);

    if (this.isMobileMenuOpen && window.innerWidth >= 768) {
      this.closeMobileMenu();
    }
  }

  ngOnDestroy() {
    clearTimeout(this.resizeTimer);
    this.lockBodyScroll(false);
  }

  get currentLang() {
    return this.languageService.lang();
  }

  switchLanguage(lang: string) {
    this.languageService.set(lang);
  }

  selectCurrency(currency: string) {
    this.currencyConverter.changeCurrency(currency);
    this.isDropdownOpen = false;
    this.activeCurrency = currency;
    this.showSuccessToast();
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

  showSuccessToast() {
    const currencyName = this.translate.instant(this.activeCurrency);

    this.toastr.success(
      this.currentLang === 'ar' ?
        `تم تغيير العملة إلى ${currencyName} بنجاح!` :
        `Currency changed to ${currencyName} successfully!`, '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }
}