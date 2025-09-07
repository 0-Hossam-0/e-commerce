import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { CartService } from '../../services/cart.service';
import { Cart as UserCart } from '../../types/cart.type';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [Header, Footer, CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  constructor(private cartService: CartService) {}
  cart: UserCart | null = null;
  isLoading: boolean = true;
  ngOnInit() {
    this.cartService.getUserCart().subscribe({
      next: (cart) => {
        this.cart = cart;
        this.compareCartPrices();
        this.isLoading = false;
        console.log(cart);
      },
    });
  }

  compareCartPrices() {
    this.cart!.products.map((currentProduct) => {
      const cartPrice = currentProduct.cartPrice;
      const productPrice = currentProduct.product.price;
      currentProduct.hasPriceConflict = cartPrice !== productPrice;
    });
  }

  keepItemInCart(productId: string) {
    this.cartService.keepItemInCart(productId).subscribe({
      next: () => {
        console.log('Item kept in cart:', productId);
      },
    });
  }

  removeFromCart(productId: string) {
    this.cartService.removeFromCart(productId).subscribe({
      next: () => {
        this.cart!.products = this.cart!.products.filter(
          (p) => p.product.id !== productId
        );
      },
    });
  }
}
