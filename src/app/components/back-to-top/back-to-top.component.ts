import { Component, HostListener, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-back-to-top',
  styleUrl: './back-to-top.component.scss',
  templateUrl: './back-to-top.component.html',
})
export class BackToTopComponent {
  showScrollTop = signal(false);

  @HostListener('window:scroll')
  onWindowScroll() {
    this.showScrollTop.set(window.scrollY > 300);
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
