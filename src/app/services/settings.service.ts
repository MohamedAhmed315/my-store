import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MainSettingsModel } from '../models/settings.model';

function createDefaultSettings(): Required<MainSettingsModel> {
    return {
        primaryColor: '#724c9c',
        secondaryColor: '#4a5565',
        siteName: 'My Store',
        favicon: "favicon.ico",
        siteLogo: "/assets/images/icons/logo.svg",
        heroBanner: "/assets/images/hero-banner.webp"
    };
}

@Injectable({
    providedIn: 'root'
})
export class SettingsService {
    mainSettings: MainSettingsModel = createDefaultSettings();

    constructor() {
        const mainSettings = localStorage.getItem('mainSettings');
        if (mainSettings) {
            this.mainSettings = JSON.parse(mainSettings);
        }
        this.setColorTheme();

        if (this.mainSettings.favicon) {
            this.setFavicon(this.mainSettings.favicon);
        }
    }

    setColorTheme() {
        document.documentElement.style.setProperty('--primary-color', this.mainSettings.primaryColor);
        document.documentElement.style.setProperty('--secondary-color', this.mainSettings.secondaryColor);
        this.setLocalStorage();
    }

    setSiteName(siteName: string) {
        this.mainSettings.siteName = siteName;
        this.setLocalStorage();
    }

    setFavicon(iconUrl: string) {
        let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");

        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }

        link.type = 'image/png';
        link.href = iconUrl;

        this.mainSettings.favicon = iconUrl;
        this.setLocalStorage();
    }

    setSiteLogo(logoUrl: string) {
        this.mainSettings.siteLogo = logoUrl;
        this.setLocalStorage();

        const logoImg = document.getElementById('site-logo') as HTMLImageElement;
        if (logoImg) {
            logoImg.src = logoUrl;
        }
    }

    setHeroBanner(imgUrl: string) {
        this.mainSettings.heroBanner = imgUrl;
        this.setLocalStorage();

        const bannerImg = document.getElementById('hero-banner') as HTMLImageElement;
        if (bannerImg) {
            bannerImg.src = imgUrl;
        }
    }

    setLocalStorage() {
        localStorage.setItem('mainSettings', JSON.stringify(this.mainSettings));
    }

    resetSettings() {
        const defaults = createDefaultSettings();
        this.mainSettings = defaults;

        this.setColorTheme();
        this.setFavicon(defaults.favicon);
        this.setSiteLogo(defaults.siteLogo);
        this.setHeroBanner(defaults.heroBanner);
        localStorage.removeItem('mainSettings');
    }
}