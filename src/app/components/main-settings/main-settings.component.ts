import { CommonModule } from '@angular/common';
import { Component, DOCUMENT, HostListener, inject } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SettingsService } from '../../services/settings.service';

@Component({
  imports: [CommonModule, TranslatePipe],
  selector: 'app-main-settings',
  styleUrl: './main-settings.component.scss',
  templateUrl: './main-settings.component.html',
})
export class MainSettingsComponent {
  private document = inject(DOCUMENT);
  public settings = inject(SettingsService)
  isSettingsPanelOpen = false;
  isResizing = false;
  private resizeTimer?: ReturnType<typeof setTimeout>;

  toggleSettingsPanel() {
    this.isSettingsPanelOpen = !this.isSettingsPanelOpen;
    this.lockBodyScroll(this.isSettingsPanelOpen);
  }

  closeSettingsPanel() {
    this.isSettingsPanelOpen = false;
    this.lockBodyScroll(false);
  }

  private lockBodyScroll(lock: boolean) {
    this.document.body.classList.toggle('overflow-hidden', lock);
  }

  // Close the offcanvas with the Escape key
  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isSettingsPanelOpen) {
      this.closeSettingsPanel();
    }
  }

  // If the window grows to desktop size, reset the offcanvas state
  @HostListener('window:resize')
  onResize() {
    this.isResizing = true;
    clearTimeout(this.resizeTimer);
    this.resizeTimer = setTimeout(() => (this.isResizing = false), 150);

    if (this.isSettingsPanelOpen && window.innerWidth >= 768) {
      this.closeSettingsPanel();
    }
  }

  submitSettings(siteName: string, primaryColor: string, secondaryColor: string, faviconFile?: File, logoFile?: File, heroBanner?: File) {
    this.settings.mainSettings.primaryColor = primaryColor;
    this.settings.mainSettings.secondaryColor = secondaryColor;

    this.settings.setSiteName(siteName);
    this.settings.setColorTheme();

    if (faviconFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const iconUrl = e.target?.result as string;
        this.settings.setFavicon(iconUrl);
      };
      reader.readAsDataURL(faviconFile);
    }

    if (logoFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const logoUrl = e.target?.result as string;
        this.settings.setSiteLogo(logoUrl);
      };
      reader.readAsDataURL(logoFile);
    }

    if (heroBanner) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imgUrl = e.target?.result as string;
        this.settings.setHeroBanner(imgUrl);
      };
      reader.readAsDataURL(heroBanner);
    }
  }

  resetSettings(input: HTMLInputElement) {
    this.settings.resetSettings();
    console.log(this.settings.mainSettings.siteName);

    input.value = this.settings.mainSettings.siteName;
  }

  ngOnDestroy() {
    clearTimeout(this.resizeTimer);
    this.lockBodyScroll(false);
  }
}
