import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../types/product.type';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private productSubject = new BehaviorSubject<Product[] | null>(null);
  productObservable = this.productSubject.asObservable();
  constructor(private _http: HttpClient, private authService: AuthService) {}
  getHomeProducts() {
    this._http
      .get<{ products: Product[] }>(`${environment.apiUrl}/product/home`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.authService.getAccessToken()}`,
        },
        withCredentials: true,
      })
      .subscribe({
        next: (response) => {
          const products = response.products;
          this.productSubject.next(products);
        },
        error: () => {
          this.productSubject.next(null);
        },
      });
  }

  getProductBySlug(slug: string) {
    return this._http.get<{ product: Product }>(
      `${environment.apiUrl}/product/${slug}`,
      { withCredentials: true, observe: 'response' }
    );
  }

  deleteProduct(id: string) {
    return this._http.delete(`${environment.apiUrl}/product/${id}`, {
      withCredentials: true,
      observe: 'response',
    });
  }

  editProduct(id: string, productData: FormData) {
    return this._http.put(`${environment.apiUrl}/product/${id}`, productData, {
      withCredentials: true,
      observe: 'response',
    });
  }

  getProducts() {
    return this._http.get<{ products: Product[] }>(
      `${environment.apiUrl}/product`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }
}
