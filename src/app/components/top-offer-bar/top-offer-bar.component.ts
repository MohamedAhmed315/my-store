import { Component, ElementRef, inject, Input, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-top-offer-bar',
  imports: [TranslatePipe],
  templateUrl: './top-offer-bar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './top-offer-bar.component.scss'
})
export class TopOfferBarComponent {

  @Input() offerEndDate: Date = new Date('2026-12-31T23:59:59');
  @Input() offerMessageEN: string = '';
  @Input() offerMessageAR: string = '';
  days: number = 0;
  hours: number = 0;
  minutes: number = 0;
  seconds: number = 0;
  private translate = inject(TranslateService);
  private parentElement = inject(ElementRef<HTMLElement>);
  private subscription = new Subscription();
  currentLang: string = 'en';

  constructor() {
    const browserLang = this.translate.getBrowserLang() || 'en';
    this.translate.use(browserLang);
    this.currentLang = browserLang;
  }

  ngOnInit() {
    this.subscription.add(
      this.translate.onLangChange.subscribe(e => {
        this.currentLang = e.lang;
      })
    );

    setInterval(() => {
      this.countdownTimer();
    }, 1000);
  }

  countdownTimer() {
    const now = Date.now();
    const remainingTime = this.offerEndDate.getTime() - now;

    if (remainingTime < 0) {
      this.days = 0;
      this.hours = 0;
      this.minutes = 0;
      this.seconds = 0;
    } else {
      this.days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
      this.hours = Math.floor((remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      this.minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
      this.seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
    }
  }

  closeOfferBar() {
    this.parentElement.nativeElement.remove();
  }
}
