import { Component, OnInit } from '@angular/core';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { TestimonialService } from '../../../services/testimonial.service';
import { Testimonial } from '../../../types/testimonials.type';
import { CommonModule } from '@angular/common';
import { TimeAgoPipe } from '../../../time-ago-pipe';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../types/order.type';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-panel',
  imports: [
    AdminSidebar,
    AdminHeader,
    AdminFooter,
    CommonModule,
    FormsModule,
    TimeAgoPipe,
  ],
  templateUrl: './admin-panel.html',
  styleUrl: './admin-panel.css',
})
export class AdminPanel implements OnInit {
  testimonials: Testimonial[] = [];
  orders: Order[] = [];
  constructor(
    private testimonialService: TestimonialService,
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
    this.testimonialService.getAdminTestimonials().subscribe({
      next: (response) => {
        if (response.body) {
          this.testimonials = response.body.testimonials;
        }
      },
    });
  }
  handleApprove(id: string) {
    this.testimonialService.approveTestimonials(id).subscribe({
      next: (response) => {
        this.testimonials = this.testimonials.filter(
          (testimonial) => id !== testimonial._id
        );
      },
    });
  }

  handleDelete(id: string) {
    this.testimonialService.deleteTestimonials(id).subscribe({
      next: (response) => {
        this.testimonials = this.testimonials.filter(
          (testimonial) => id !== testimonial._id
        );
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
}
