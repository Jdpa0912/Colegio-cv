import { bootstrapApplication } from '@angular/platform-browser';
import { withFetch, provideHttpClient, withInterceptors } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { AuthInterceptor } from './app/core/interceptors/auth.interceptor';

bootstrapApplication(AppComponent, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideHttpClient(
      withFetch(),                 // 👈 evita warnings NG02801
      withInterceptors([AuthInterceptor])
    ),
  ],
});
