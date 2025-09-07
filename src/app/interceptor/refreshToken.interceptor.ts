import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { getGpu } from '../utils/gpu.util';
import { Router } from '@angular/router';


export const refreshTokenInterceptor: HttpInterceptorFn = (req, next) => {
  const gpu = getGpu();

  const baseReq = gpu
    ? req.clone({ setHeaders: { 'x-device-gpu': gpu } })
    : req;

  return next(baseReq)
};
