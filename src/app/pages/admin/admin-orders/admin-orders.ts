import { Component, OnInit } from '@angular/core';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../types/order.type';
import { Testimonial } from '../../../types/testimonials.type';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-orders',
  imports: [AdminHeader, AdminFooter, AdminSidebar, FormsModule, CommonModule],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.css',
})
export class AdminOrders implements OnInit {
  testimonials: Testimonial[] = [];
  orders: Order[] = [];
  constructor(
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.orderService.getAllOrders().subscribe({
      next: (response) => {
        if (response.body) {
          this.orders = response.body.orders;
        }
      },
    });
  }

  get totalOrdersPrice(): number {
    return this.orders.reduce((sum, order) => sum + order.totalPrice, 0);
  }
  onSelect(event: Event, id: string) {
    const value = (event.target as HTMLSelectElement).value;
    this.orderService.changeOrderStatus(id, value).subscribe({
      next(response) {
        alert('Status got updated');
      },
    });
  }

  get getProcessingOrdersCount(): number {
    return this.orders.filter(order => order.status !== 'Cancelled' && order.status !== 'Delivered').length;
  }
}
