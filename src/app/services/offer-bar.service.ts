// offer-bar.service.ts
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class OfferBarService {
    readonly isOpen = signal(true);

    close() {
        this.isOpen.set(false);
    }
}