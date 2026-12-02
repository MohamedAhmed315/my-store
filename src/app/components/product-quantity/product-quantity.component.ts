import { Component, computed, inject, input, model } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  imports: [],
  selector: 'app-product-quantity',
  styleUrl: './product-quantity.component.scss',
  templateUrl: './product-quantity.component.html',
})
export class ProductQuantityComponent {
  private cartService = inject(CartService);

  productId = input.required<Product['id']>();
  quantity = model(1);
  min = input(1);

  protected value = computed(() => this.quantity() ?? this.min());

  increaseQuantity() {
    const newQty = this.value() + 1;
    this.quantity.set(newQty);
    this.cartService.updateQuantity(this.productId(), newQty);
  }

  decreaseQuantity() {
    if (this.value() > this.min()) {
      const newQty = this.value() - 1;
      this.quantity.set(newQty);
      this.cartService.updateQuantity(this.productId(), newQty);
    }
  }

  removeFromCart() {
    this.cartService.removeFromCart(this.productId());
  }
}
