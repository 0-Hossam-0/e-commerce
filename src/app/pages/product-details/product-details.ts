import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { LucideAngularModule, Star, ArrowBigLeft } from 'lucide-angular';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../types/product.type';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  imports: [CommonModule, Header, Footer, LucideAngularModule],
})
export class ProductDetails implements OnInit {
  rating = 0;
  stars = Array(5).fill(0);
  readonly starIcon = Star;
  readonly backIcon = ArrowBigLeft;
  product: Product | null = null;

  constructor(private productService: ProductService, private router: Router, private cartService: CartService) {}

  ngOnInit() {
    const slug = this.router.url.split('/').pop();
    if (slug) {
      this.productService.getProductBySlug(slug).subscribe({
        next: (response) => {
          this.product = response.body?.product || null;
          console.log(this.product);
        },
        error: () => {
          this.router.navigate(['/']);
          this.product = null;
        },
      });
    }
  }
  getStarIcon(index: number): string {
    return index < this.rating ? 'bg-yellow-500' : 'bg-white';
  }

  selectedSize: string | null = null;
  selectedColor: string | null = null;
  quantity = 1;

  selectSize(size: string) {
    this.selectedSize = size;
  }

  selectColor(color: string) {
    this.selectedColor = color;
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(productId: string) {
    this.cartService.addToCart(productId, this.quantity).subscribe({
      next: (response) => {
        alert('Product added to cart successfully!');
      },
      error: (error) => {
        alert('Failed to add product to cart.');
      },
    });
  }
}
