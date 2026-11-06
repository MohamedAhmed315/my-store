import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-theme-change',
  styleUrl: './theme-change.component.scss',
  templateUrl: './theme-change.component.html',
})
export class ThemeChangeComponent {
  isDarkTheme = false;

  toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark');
    this.isDarkTheme = !this.isDarkTheme;
  }
}
