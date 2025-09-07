import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../types/product.type';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [Header, Footer],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() {
    this.productService.productObservable.subscribe((products) => {
      if (products) {
        this.products = products;
        this.loading = false;
      } else {
        this.error = 'Failed to load products.';
        this.loading = false;
      }
    });
    this.productService.getHomeProducts();
  }

  addToCart(productId: string, quantity: number) {
    this.cartService.addToCart(productId, quantity).subscribe({
      next: () => {
        this.router.navigate(['/cart']);
      },
      error: () => {
      },
    });
  }
}
