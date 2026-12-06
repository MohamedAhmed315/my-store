import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [RouterLink, TranslatePipe],
  selector: 'app-shopping-cart-icon',
  styleUrl: './shopping-cart-icon.component.scss',
  templateUrl: './shopping-cart-icon.component.html',
})
export class ShoppingCartIconComponent {
  cartService = inject(CartService);
}
