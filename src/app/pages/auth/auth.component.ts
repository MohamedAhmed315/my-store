import { Component, inject, DestroyRef } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthenticationService } from '../../services/authentication.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  imports: [TranslatePipe, ReactiveFormsModule, RouterLink],
  selector: 'app-auth',
  styleUrl: './auth.component.scss',
  templateUrl: './auth.component.html',
})
export class AuthComponent {
  private authenticationService = inject(AuthenticationService);
  private destroyRef = inject(DestroyRef);
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);
  private router = inject(Router);
  private hintDisplayed: boolean = false;
  private route = inject(ActivatedRoute);

  loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  get currentLang() {
    return this.languageService.lang();
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    this.authenticationService.login(username, password)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          this.showSuccessToast();
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/';

          setTimeout(() => {
            this.router.navigateByUrl(returnUrl);
          }, 1000);

        },
        error: (err) => {
          this.showSErrorToast();
        }
      });
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        'تم تسجيل الدخول بنجاح!' :
        'Logged in successfully!', '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }

  showSErrorToast() {
    this.toastr.error(
      this.currentLang === 'ar' ?
        'لم يتم العثور على المستخدم. من فضلك حاول مرة أخرى.!' :
        'Could not find the user. Please try again.',
      this.currentLang === 'ar' ?
        'خطأ في تسجيل الدخول!' : 'Error logging in!',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }

  openHint() {
    this.hintDisplayed = !this.hintDisplayed;
  }
}