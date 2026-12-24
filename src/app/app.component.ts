import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LanguageService } from './services/language-service.service';
import { FooterComponent } from './components/footer/footer.component';
import { BackToTopComponent } from './components/back-to-top/back-to-top.component';
import { CommonModule } from '@angular/common';
import { OfferBarService } from './services/offer-bar.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { MainSettingsComponent } from './components/main-settings/main-settings.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, BackToTopComponent, CommonModule, MainSettingsComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'my-store';

  private languageService = inject(LanguageService);
  offerBarService = inject(OfferBarService);
  private router = inject(Router);

  constructor() { this.languageService.init(); }

  private noPadding = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => {
        // walk down to the deepest activated route
        let route = this.router.routerState.snapshot.root;
        while (route.firstChild) route = route.firstChild;
        return route.data['noPadding'] === true;
      })
    ),
    { initialValue: false }
  );

  mainClasses = computed(() => {
    if (this.noPadding()) return '';
    return 'px-4 pb-14 ' + (this.offerBarService.isOpen() ? 'pt-36' : 'pt-24');
  });
}
