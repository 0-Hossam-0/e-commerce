import { Component, OnDestroy, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscriber, Subscription } from 'rxjs';
import { Product } from '../../types/product.type';
import { ProductService } from '../../services/product.service';
import { TestimonialService } from '../../services/testimonial.service';
import { Testimonial } from '../../types/testimonials.type';
import { LucideAngularModule, MapPin } from 'lucide-angular';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, RouterLink, CommonModule, LucideAngularModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnDestroy, OnInit {
  constructor(
    private productService: ProductService,
    private testimonialService: TestimonialService
  ) {
    this.productService.getHomeProducts();
    this.testimonialService.getTestimonials();
  }
  testimonials: Testimonial[] | null = null;
  private productsSubscription!: Subscription;
  products: Product[] | null = null;
  readonly location = MapPin

  ngOnInit(): void {
    this.productsSubscription = this.productService.productObservable.subscribe(
      (products) => {
        this.products = products;
      }
    );
    this.testimonialService.getTestimonials().subscribe({
      next: (testimonials) => {
        this.testimonials = testimonials;
      },
    });
  }

  ngOnDestroy(): void {
    if (this.productsSubscription) {
      this.productsSubscription.unsubscribe();
    }
  }
}
