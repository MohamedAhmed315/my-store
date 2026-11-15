import { Component, inject } from '@angular/core';
import { WishlistService } from '../../services/wishlist.service';

@Component({
  imports: [],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.scss',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent {
  wishlistService = inject(WishlistService);
  
  ngOnInit() {
    console.log('Current Wishlist:', this.wishlistService.wishlist());
  }
}
