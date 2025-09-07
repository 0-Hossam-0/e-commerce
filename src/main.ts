import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { APP_INITIALIZER } from '@angular/core';
import { App } from './app/app';
import { authInterceptor } from './app/interceptor/auth.interceptor';
import { refreshTokenInterceptor } from './app/interceptor/refreshToken.interceptor';
import { AuthService } from './app/services/auth.service';
import { provideRouter, Router } from '@angular/router';
import { appConfig } from './app/app.config';

export function initApp(authService: AuthService, router: Router) {
  return async () => {
    try {
      await authService.refreshAccessToken().toPromise();
      await authService.saveUser().toPromise()

      console.log('Access token refreshed successfully.');
    } catch (err: any) {}
  };
}

bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideHttpClient(
      withInterceptors([authInterceptor, refreshTokenInterceptor])
    ),
    AuthService,
    {
      provide: APP_INITIALIZER,
      useFactory: initApp,
      deps: [AuthService, Router],
      multi: true,
    },
  ],
}).catch((err) => console.error('Bootstrap Error:', err));
