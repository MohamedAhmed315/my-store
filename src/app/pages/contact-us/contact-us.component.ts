import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { LanguageService } from '../../services/language-service.service';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Field = 'name' | 'email' | 'subject' | 'message';

@Component({
  imports: [ReactiveFormsModule, TranslatePipe],
  selector: 'app-contact-us',
  styleUrl: './contact-us.component.scss',
  templateUrl: './contact-us.component.html',
})
export class ContactUsComponent {
  private fb = inject(NonNullableFormBuilder);
  toastr = inject(ToastrService);
  private languageService = inject(LanguageService);

  get currentLang() {
    return this.languageService.lang();
  }

  readonly details = [
    { label: 'email', value: 'email@example.com', href: 'mailto:email@example.com' },
    { label: 'phone', value: '+1 234 567 890', href: 'tel:+1234567890' },
    { label: 'office', value: '123 Example Street, Your City', href: null },
    { label: 'working-hours', value: 'Monday to Friday, 9:00 to 17:00', href: null },
  ];

  readonly fields: { key: Field; label: string; type: string; autocomplete: string; error: string }[] = [
    { key: 'name', label: 'full-name', type: 'text', autocomplete: 'name', error: 'name-error' },
    { key: 'email', label: 'email', type: 'email', autocomplete: 'email', error: 'email-error' },
    { key: 'subject', label: 'subject', type: 'text', autocomplete: 'off', error: 'subject-error' },
  ];

  readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  readonly status = signal<Status>('idle');

  readonly items = ['response', 'hours', 'visit', 'support'];

  invalid(key: Field): boolean {
    const control = this.form.controls[key];
    return control.invalid && control.touched;
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');

    await new Promise(resolve => setTimeout(resolve, 1000));
    this.showSuccessToast();
    console.log('Dummy submit:', this.form.getRawValue());

    this.form.reset();
    this.status.set('sent');
  }

  showSuccessToast() {
    this.toastr.success(
      this.currentLang === 'ar' ?
        'تم إرسال رسالتك بنجاح. سيتم الرد عليكم قريبا!' :
        'Your message was sent successfully. We will contact you soon!', '',
      {
        timeOut: 3000,
        positionClass: this.currentLang === 'ar' ? 'toast-top-right' : 'toast-top-left',
        closeButton: true,
      });
  }
}
