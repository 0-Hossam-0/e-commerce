import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Faq } from '../types/faq.type';
import { map } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class FaqService {
  constructor(private _http: HttpClient) {}
  getFaq() {
    return this._http.get<{ faqs: Faq[] }>(`${environment.apiUrl}/faq`, {
      withCredentials: true,
      observe: 'response',
    }).pipe(
      map((res) => {
        if (res.status == 200 && res.body) {
          const faqs = res.body.faqs as Faq[];
          return faqs || [];
        }
        return [];
      })
    );
  }
}
