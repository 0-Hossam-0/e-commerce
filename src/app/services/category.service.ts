import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private _http: HttpClient) {}

  getCategories() {
    return this._http.get<{ categories: string[] }>(
      `${environment.apiUrl}/category`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }
}
