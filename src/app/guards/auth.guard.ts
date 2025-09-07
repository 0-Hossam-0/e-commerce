import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const isAuth = !!authService.user;
  console.log(authService.user);
  if(isAuth) return true
  router.navigate(['/signin']);
  return false;
};
