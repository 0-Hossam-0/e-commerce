import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';
import { Order } from '../types/order.type';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private _http: HttpClient) {}

  getOrders() {
    return this._http
      .get<{ orders: Order[] }>(`${environment.apiUrl}/order`, {
        withCredentials: true,
        observe: 'response',
      })
      .pipe(
        map((res) => {
          if (res.status === 200 && res.body) {
            const orders = res.body.orders as Order[];
            return orders || [];
          }
          return [];
        })
      );
  }
  getAllOrders() {
    return this._http.get<{ orders: Order[] }>(
      `${environment.apiUrl}/order/all`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  changeOrderStatus(id: string, status: string) {
    return this._http.patch(
      `${environment.apiUrl}/order/status/${id}`,
      { status },
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }
}
