import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-sidebar',
  imports: [RouterLink],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.css',
})
export class AdminSidebar implements AfterViewInit {
  @ViewChild('dashboard') dashboard!: ElementRef;
  @ViewChild('orders') orders!: ElementRef;
  @ViewChild('products') products!: ElementRef;
  @ViewChild('testimonials') testimonials!: ElementRef;
  @ViewChild('customers') customers!: ElementRef;
  @ViewChild('reports') reports!: ElementRef;

  currentPageUrl!: string;
  constructor(private router: Router) {}
  ngAfterViewInit(): void {
    this.currentPageUrl = this.router.url.split('/').reverse()[0];
    switch (this.currentPageUrl) {
      case 'dashboard':
        const dashboardElement = this.dashboard
          .nativeElement as HTMLTextAreaElement;
        dashboardElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
      case 'orders':
        const ordersElement = this.orders.nativeElement as HTMLTextAreaElement;
        ordersElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
      case 'products':
        const productsElement = this.products
          .nativeElement as HTMLTextAreaElement;
        productsElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
      case 'testimonials':
        const testimonialsElement = this.testimonials
          .nativeElement as HTMLTextAreaElement;
        testimonialsElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
      case 'customers':
        const customersElement = this.customers
          .nativeElement as HTMLTextAreaElement;
        customersElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
      case 'reports':
        const reportsElement = this.reports
          .nativeElement as HTMLTextAreaElement;
        reportsElement.classList.add(
          'text-primary',
          'bg-blue-50',
          'font-medium'
        );
        break;
    }
  }
}
