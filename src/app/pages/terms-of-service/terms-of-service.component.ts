import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-terms-of-use',
  styleUrl: './terms-of-service.component.scss',
  templateUrl: './terms-of-service.component.html',
})
export class TermsOfServiceComponent {
}
