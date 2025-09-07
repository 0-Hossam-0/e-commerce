import { Component, OnInit } from '@angular/core';
import { Header } from '../pages/header/header';
import { Footer } from '../pages/footer/footer';
import { CommonModule } from '@angular/common';
import { OrderService } from '../services/order.service';
import { Order } from '../types/order.type';

@Component({
  selector: 'app-orders',
  imports: [Header, Footer, CommonModule, Header, Footer],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  orders: Order[] = [];
  isLoading = true;
  constructor(private orderService: OrderService) {}
  ngOnInit() {
    this.orderService.getOrders().subscribe((orders) => {
      this.orders = orders;
    });
    this.isLoading = false;
  }
  toggleDetails(id: string) {
    const element = document.getElementById(id) as HTMLElement;
    if (element.classList.contains('max-h-0')) {
      element.classList.remove('max-h-0');
      element.classList.add('max-h-[500px]');
    } else {
      element.classList.add('max-h-0');
      element.classList.remove('max-h-[500px]');
    }
  }
}
