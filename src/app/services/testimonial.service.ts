import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Testimonial } from '../types/testimonials.type';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class TestimonialService {
  constructor(private _http: HttpClient) {}
  getTestimonials() {
    return this._http
      .get<{ testimonials: Testimonial[] }>(
        `${environment.apiUrl}/testimonial/home`,
        {
          withCredentials: true,
          observe: 'response',
        }
      )
      .pipe(
        map((res) => {
          if (res.status === 200 && res.body) {
            const testimonials = res.body.testimonials as Testimonial[];
            return testimonials;
          }
          return [];
        })
      );
  }

  getAdminTestimonials() {
    return this._http.get<{ testimonials: Testimonial[] }>(
      `${environment.apiUrl}/testimonial/all`,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  approveTestimonials(id: string) {
    return this._http.patch(`${environment.apiUrl}/testimonial/${id}/approve`, {
      withCredentials: true,
      observe: 'response',
    });
  }
  deleteTestimonials(id: string) {
    return this._http.patch(`${environment.apiUrl}/testimonial/${id}/delete`, {
      withCredentials: true,
      observe: 'response',
    });
  }
}
