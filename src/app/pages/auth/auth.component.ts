import { Component, inject, OnInit, DestroyRef } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  imports: [],
  selector: 'app-auth',
  styleUrl: './auth.component.scss',
  templateUrl: './auth.component.html',
})
export class AuthComponent implements OnInit {
  private authenticationService = inject(AuthenticationService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.authenticationService.login('emilys', 'emilyspass')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          console.log('Login successful:', response);
        },
        error: (err) => {
          console.error('Login failed:', err);
        }
      });
  }
}