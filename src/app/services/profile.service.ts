import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  constructor(private http: HttpClient) {}

  updateAvatar(avatar: File) {
    const formData = new FormData();
    formData.append('avatar', avatar);
    return this.http.patch<{ message: string }>(
      `${environment.apiUrl}/user/avatar`,
      formData,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }

  updateUserProfile(
    name: string,
    phone: string,
    location: string,
    age: number,
    avatar: File,
    gender: 'Male' | 'Female' | 'Other'
  ) {
    const formData = new FormData();
    console.log(name, phone, location, age, avatar, gender);
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('location', location);
    formData.append('age', age.toString());
    formData.append('gender', gender);
    return this.http.put<{ message: string }>(
      'http://localhost:3000/api/user',
      formData,
      {
        withCredentials: true,
        observe: 'response',
      }
    );
  }
}
