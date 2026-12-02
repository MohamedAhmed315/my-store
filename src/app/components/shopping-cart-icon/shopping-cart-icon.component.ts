import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  imports: [RouterLink],
  selector: 'app-shopping-cart-icon',
  styleUrl: './shopping-cart-icon.component.scss',
  templateUrl: './shopping-cart-icon.component.html',
})
export class ShoppingCartIconComponent {
  cartService = inject(CartService);
}
