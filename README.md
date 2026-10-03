
# Velora Market — Angular npm Test Store

A branded Angular standalone ecommerce test website for integrating the Twinalyze Web Analytics SDK through npm.

The project already contains direct npm imports and calls for:

- Signup identify
- Login identify
- Email used as the Twinalyze `userId`
- Add to cart
- Begin checkout
- Purchase completed
- Testing Lab custom events
- Notification permission
- Local notification testing
- FCM worker checking
- Search, form, download, routing, and scroll testing

The project intentionally has no active Twinalyze `init()` call, API credentials, or CDN script. You will configure initialization yourself.

---

## 1. Install and run

```bash
npm install
npm start
```

Open:

```text
http://localhost:4200
```

The SDK dependency is already present in `package.json`:

```json
"@twinalyze/web-analytics": "^1.0.24"
```

Change the version when your required SDK release is different.

For a locally packed SDK:

```bash
npm uninstall @twinalyze/web-analytics
npm install "E:\path\to\twinalyze-web-analytics-1.0.XX.tgz"
```

---

## 2. Do not add a CDN script

This is the npm version. Do not add this to `src/index.html`:

```html
<script src="https://cdn.jsdelivr.net/npm/@twinalyze/web-analytics@VERSION/dist/cdn.global.min.js"></script>
```

Do not use:

```ts
window.TwinalyzeAnalytics
```

The event files directly import the npm package.

---

## 3. Initialize Twinalyze once in `src/main.ts`

Open:

```text
src/main.ts
```

Add the SDK import:

```ts
import TwinalyzeAnalytics from '@twinalyze/web-analytics';
```

Place the `init()` call before `bootstrapApplication(...)`:

```ts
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

  enhancedMeasurement: {
    pageView: true,
    scrollDepth: true,
    elementClick: true,

    searchResultsView: {
      params: ['q', 's', 'search', 'query'],
    },

    formInteractions: true,

    fileDownloads: {
      extensions: [
        'pdf',
        'zip',
        'apk',
        'doc',
        'docx',
        'xls',
        'xlsx',
        'ppt',
        'pptx',
      ],
    },
  },
});
```

Final structure:

```ts
import TwinalyzeAnalytics from '@twinalyze/web-analytics';
import { bootstrapApplication } from '@angular/platform-browser';
import {
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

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

  enhancedMeasurement: {
    pageView: true,
    scrollDepth: true,
    elementClick: true,

    searchResultsView: {
      params: ['q', 's', 'search', 'query'],
    },

    formInteractions: true,

    fileDownloads: {
      extensions: [
        'pdf',
        'zip',
        'apk',
        'doc',
        'docx',
        'xls',
        'xlsx',
        'ppt',
        'pptx',
      ],
    },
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
```

A copy-ready inactive example is included at:

```text
docs/snippets/twinalyze-main.example.ts
```

Initialize the SDK only once.

---

## 4. Identify calls already added

### Signup

File:

```text
src/app/pages/signup.component.ts
```

```ts
import TwinalyzeAnalytics from '@twinalyze/web-analytics';

TwinalyzeAnalytics.identify(
  sessionUser.email,
  {
    name: sessionUser.name,
    internalUserId: sessionUser.id,
    accountType: 'customer',
    authenticationEvent: 'signup',
    signupSource: 'velora_angular_npm_store',
    signupDate: sessionUser.createdAt,
  },
);
```

### Login

File:

```text
src/app/pages/login.component.ts
```

```ts
TwinalyzeAnalytics.identify(
  sessionUser.email,
  {
    name: sessionUser.name,
    internalUserId: sessionUser.id,
    accountType: 'customer',
    authenticationEvent: 'login',
    signupDate: sessionUser.createdAt,
    lastLoginAt: sessionUser.lastLoginAt,
  },
);
```

The first argument is the email, so it becomes the Twinalyze `userId`.

---

## 5. Manual events already added

Each event file imports:

```ts
import TwinalyzeAnalytics from '@twinalyze/web-analytics';
```

### Add to cart

```text
src/app/services/cart.service.ts
```

```ts
TwinalyzeAnalytics.track(
  'addToCart',
  {
    productId: product.id,
    productName: product.name,
    category: product.category,
    price: product.price,
    quantity: safeQuantity,
    currency: 'USD',
  },
);
```

### Begin checkout

```text
src/app/pages/cart.component.ts
```

Event:

```text
beginCheckout
```

### Purchase completed

```text
src/app/pages/checkout.component.ts
```

Event:

```text
purchaseCompleted
```

### Testing Lab event

```text
src/app/pages/testing-lab.component.ts
```

Default event:

```text
testingLabAction
```

There is no `getTwinalyze()` function, analytics wrapper, or Angular analytics service.

---

## 6. Notification permission

Open:

```text
http://localhost:4200/testing-lab
```

Click:

```text
Enable notifications
```

The button calls:

```ts
Notification.requestPermission();
```

Expected flow:

```text
User clicks the button
→ Browser displays Allow / Block
→ User chooses Allow
→ Permission becomes granted
→ Twinalyze detects the permission
→ SDK registers the FCM worker
→ Firebase generates an FCM token
→ SDK sends the token using identify
```

---

## 7. Configure the FCM worker

The worker is already in the correct location:

```text
public/twinalyze-fcm-sw.js
```

Replace these placeholders:

```text
YOUR_FIREBASE_API_KEY
YOUR_PROJECT
YOUR_PROJECT_ID
YOUR_MESSAGING_SENDER_ID
YOUR_FIREBASE_APP_ID
YOUR_PUBLIC_VAPID_KEY
```

Keep the initialization paths as:

```ts
fcm: {
  enabled: true,
  configUrl: '/twinalyze-fcm-sw.js',
  serviceWorkerPath: '/twinalyze-fcm-sw.js',
}
```

Do not import the worker into Angular and do not add it as a normal HTML script.

Verify:

```text
http://localhost:4200/twinalyze-fcm-sw.js
```

It must return JavaScript with status `200`.

---

## 8. Test the integration

| Website action | Expected result |
|---|---|
| Open the website | `pageView` |
| Change an Angular route | `pageView` |
| Click links and buttons | `elementClick` |
| Focus and submit forms | Form events |
| Search at `/products?q=lamp` | `searchResultsView` |
| Download the test ZIP | `fileDownload` |
| Scroll through Testing Lab | `scrollDepth` |
| Signup or login | `identify` |
| Add a product | `addToCart` |
| Continue to checkout | `beginCheckout` |
| Complete the order | `purchaseCompleted` |
| Send the lab event | Custom event |
| Enable notifications | Permission and FCM identify |

Events may appear inside an events batch.

---

## 9. Verify in DevTools

Open:

```text
DevTools → Network → Fetch/XHR
```

Verify the SDK initialization, identify requests, and event batch requests.

For notifications:

```text
DevTools → Application → Service Workers
```

Confirm that:

```text
/twinalyze-fcm-sw.js
```

is active.

When changing Firebase configuration, unregister the old worker, clear site data, and hard refresh.

---

## 10. Type declaration fallback

The project includes:

```text
src/global.d.ts
```

This declares the npm module for Angular TypeScript projects where the installed SDK release does not expose its own type declaration.

When the SDK package includes complete official TypeScript declarations, this fallback file can be removed.

---

## 11. Project structure

```text
velora-angular-npm-test-store/
├── docs/
│   └── snippets/
│       └── twinalyze-main.example.ts
│
├── public/
│   ├── downloads/
│   │   └── velora-test-download.zip
│   ├── favicon.svg
│   └── twinalyze-fcm-sw.js
│
├── src/
│   ├── app/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── app.component.ts
│   │   ├── app.routes.ts
│   │   ├── data.ts
│   │   └── models.ts
│   ├── global.d.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
│
├── angular.json
├── package.json
├── README.md
└── tsconfig.json
```



## Steps

1). Download the twinalyze script
2). Add script of api and client Id in main.ts
3). In global.d.ts there is import of twinalyze-analytics
4). In src/app/services/cart.service.ts there is manual events
5). In src/app/pages/signup.components.ts there is idenifty method
=======

