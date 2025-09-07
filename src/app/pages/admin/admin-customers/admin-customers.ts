import { Component, OnInit } from '@angular/core';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../types/user.type';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../types/order.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-customers',
  imports: [AdminSidebar, AdminHeader, AdminFooter, CommonModule],
  templateUrl: './admin-customers.html',
  styleUrl: './admin-customers.css',
})
export class AdminCustomers implements OnInit {
  users: (User & { orders: Order[] })[] = [];
  orders: Order[] = [];

  constructor(
    private authService: AuthService,
    private orderService: OrderService
  ) {}
  ngOnInit(): void {
    this.authService.getUsers().subscribe({
      next: (response) => {
        if (response.body) {
          this.users = response.body.users;
          console.log(this.users);
        }
      },
    });
    this.orderService.getAllOrders().subscribe({
      next: (response) => {
        if (response.body) {
          this.orders = response.body.orders;
        }
      },
    });
  }

  get averageNewCustomersPerMonth(): number {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const newCustomers = this.users.filter((user) => {
      const createdAt = new Date(user.createdAt);
      return createdAt >= sixMonthsAgo;
    });

    return Math.round(newCustomers.length / 6);
  }

  get averageOrderValue(): number {
    const total = this.orders.reduce((sum, order) => sum + order.totalPrice, 0);
    return total / this.orders.length || 0;
  }

  handleBlock(id: string) {
    this.authService.blockUser(id).subscribe({
      next: () => {
        this.users = this.users;
        alert('User Blocked Successfully');
      },
    });
  }
  handlePromote(id: string) {
    this.authService.promoteUser(id).subscribe({
      next: () => {
        alert('User Promoted Successfully');
        this.users = this.users;
      },
    });
  }
  getTotal(orders: Order[]): number {
    return orders.reduce((sum, order) => sum + order.totalPrice, 0);
  }
}
