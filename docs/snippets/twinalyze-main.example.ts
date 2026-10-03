import TwinalyzeAnalytics from '@twinalyze/web-analytics';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';

import { AppComponent } from '../../src/app/app.component';
import { routes } from '../../src/app/app.routes';

TwinalyzeAnalytics.init({
  apiKey: 'YOUR_API_KEY',
  clientId: 'YOUR_CLIENT_ID',
  apiBaseUrl: 'https://api.twinalyze.com',
  version: 'YOUR_SDK_VERSION',
  debug: true,
  persistSession: true,

  fcm: {
    enabled: true,
    configUrl: '/twinalyze-fcm-sw.js',
    serviceWorkerPath: '/twinalyze-fcm-sw.js',
  },
});

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(
      routes,
      withComponentInputBinding(),
    ),
  ],
}).catch((error: unknown) => {
  console.error(error);
});
