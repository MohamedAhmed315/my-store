import { Component, inject } from '@angular/core';
import { AuthenticationService } from '../../services/authentication.service';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.component.scss',
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private authenticationService = inject(AuthenticationService);
  private router = inject(Router);

  logout() {
    this.authenticationService.logout();
    this.router.navigate(['/']);
  }
}
