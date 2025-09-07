import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { getGpu } from '../utils/gpu.util';



export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getAccessToken();
  const gpu = getGpu();

  const headers: Record<string, string> = {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (gpu) headers['x-device-gpu'] = gpu;

  const newReq = Object.keys(headers).length ? req.clone({ setHeaders: headers }) : req;

  return next(newReq);
};
