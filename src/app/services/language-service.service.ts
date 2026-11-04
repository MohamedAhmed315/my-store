import { Injectable, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private translate = inject(TranslateService);
  readonly lang = signal<string>('en');

  init() {
    const saved = localStorage.getItem('lang');
    const browser = this.translate.getBrowserLang() === 'ar' ? 'ar' : 'en';
    this.set(saved ?? browser);
  }

  set(lang: string) {
    this.translate.use(lang);
    this.lang.set(lang);
    localStorage.setItem('lang', lang);
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }
}