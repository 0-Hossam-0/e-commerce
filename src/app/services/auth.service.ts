import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { switchMap, map, tap } from 'rxjs';
import { User } from '../types/user.type';
import { environment } from '../environment/environment';
import { Order } from '../types/order.type';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public awaitingVerification: boolean = false;
  public isRegisterVerification: boolean = false;
  private accessToken: string | null = null;
  user: User | null = null;

  constructor(private _http: HttpClient) {}

  logout() {
    return this._http
      .get(`${environment.apiUrl}/auth/logout`, {
        withCredentials: true,
      })
      .pipe(
        tap(() => {
          this.accessToken = null;
          this.user = null;
        })
      );
  }

  signIn(email: string, password: string) {
    return this._http.post<{ accessToken: string }>(
      `${environment.apiUrl}/auth/login`,
      { email, password },
      {
        observe: 'response',
        withCredentials: true,
      }
    );
  }

  confirmSignIn(code: string, email: string, password: string) {
    return this._http.post<{ accessToken: string }>(
      `${environment.apiUrl}/auth/login/confirm`,
      { code, email, password },
      {
        observe: 'response',
        withCredentials: true,
      }
    );
  }

  saveUser() {
    return this._http
      .get<{ user: User | null }>(`${environment.apiUrl}/user`, {
        observe: 'response',
        withCredentials: true,
      })
      .pipe(
        tap((response) => {
          if (response.body) {
            this.user = response.body.user;
          }
        })
      );
  }

  blockUser(id: string) {
    return this._http.patch(
      `${environment.apiUrl}/user/ban/${id}`,
      {},
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  promoteUser(id: string) {
    return this._http.patch(
      `${environment.apiUrl}/user/promote/${id}`,
      {},
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  getUsers() {
    return this._http.get<{ users: (User & { orders: Order[] })[] }>(
      `${environment.apiUrl}/user/all`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  signUp(credentials: {
    email: string;
    password: string;
    name: string;
    phone: string;
    location: string;
    gender: string;
    age: number;
  }) {
    return this._http.post(
      `${environment.apiUrl}/auth/register/request`,
      credentials,
      {
        observe: 'response',
        withCredentials: true,
      }
    );
  }

  confirmSignUp(
    code: string,
    email: string,
    password: string,
    name: string,
    phone: string,
    location: string,
    gender: string,
    age: number
  ) {
    return this._http.post<{ accessToken: string }>(
      `${environment.apiUrl}/auth/register/confirm`,
      { code, email, password, name, phone, location, gender, age },
      {
        observe: 'response',
        withCredentials: true,
      }
    );
  }

  setAccessToken(token: string) {
    this.accessToken = token;
  }
  getAccessToken() {
    return this.accessToken;
  }

  refreshAccessToken() {
    return this._http
      .get<{ accessToken: string }>(`${environment.apiUrl}/auth/refresh`, {
        withCredentials: true,
      })
      .pipe(
        switchMap((response) => {
          const token = response.accessToken;
          this.setAccessToken(token);
          return [token];
        })
      );
  }
}
