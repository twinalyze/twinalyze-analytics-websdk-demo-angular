import TwinalyzeAnalytics from '@twinalyze/web-analytics';

import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

TwinalyzeAnalytics.init({
  apiKey: 'ADD YOUR API KEY HERE',
  clientId: 'ADD YOUR ClIENT ID HERE',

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