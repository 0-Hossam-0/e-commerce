import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { environment } from '../environment/environment';
import { Cart } from '../types/cart.type';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor(private _http: HttpClient) {}

  addToCart(productId: string, quantity: number) {
    return this._http.post<{ message: string }>(
      `${environment.apiUrl}/cart`,
      { productId, quantity },
      { withCredentials: true }
    );
  }

  getUserCart() {
    return this._http
      .get(`${environment.apiUrl}/cart`, {
        withCredentials: true,
        observe: 'response',
      })
      .pipe(
        map((res) => {
          if (res.status == 200 && res.body) {
            const cart = res.body as Cart;
            return cart;
          }
          return null;
        })
      );
  }

  removeFromCart(productId: string) {
    return this._http.delete<{ message: string }>(
      `${environment.apiUrl}/cart/${productId}`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  keepItemInCart(productId: string) {
    return this._http.patch<{ message: string }>(
      `${environment.apiUrl}/cart/keep/${productId}`,
      {},
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }
}
