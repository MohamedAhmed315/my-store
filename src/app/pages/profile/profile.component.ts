import { Component, inject, signal } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  imports: [TranslatePipe, CommonModule, RouterLink],
  selector: 'app-profile',
  styleUrl: './profile.component.scss',
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  private authService = inject(AuthenticationService);
  wishlistService = inject(WishlistService);
  readonly currentUser = this.authService.currentUser;

  get currentLang() {
    return this.languageService.lang();
  }

  isLogoutModalOpen = signal(false);

  openLogoutModal() {
    this.isLogoutModalOpen.set(true);
  }

  closeLogoutModal() {
    this.isLogoutModalOpen.set(false);
  }

  confirmLogout() {
    this.authenticationService.logout();
    this.showSuccessToast();
    this.closeLogoutModal();

    setTimeout(() => {
      this.router.navigate(['/']);
    }, 1000);
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        'تم تسجيل الخروج بنجاح!' :
        'Logged out successfully!', '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }
}
