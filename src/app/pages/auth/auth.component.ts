import { Component, inject, DestroyRef } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthenticationService } from '../../services/authentication.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';
import { Router } from '@angular/router';

@Component({
  imports: [TranslatePipe, ReactiveFormsModule],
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
    // this.loading.set(true)

    // username: 'emilys',
    // password: 'emilyspass',

    this.authenticationService.login(username, password)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          console.log('Login successful:', response);
          this.showSuccessToast();
          setTimeout(() => {
            this.router.navigate(['/']);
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
}