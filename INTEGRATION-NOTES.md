# Angular npm integration locations

This project uses direct npm SDK imports for identify and manual events.

It intentionally does not contain an active `TwinalyzeAnalytics.init()` call or live credentials.

## Install

```bash
npm install
```

The package is already listed in `package.json`:

```json
"@twinalyze/web-analytics": "^1.0.24"
```

## Initialization

Configure the SDK once in:

```text
src/main.ts
```

A full inactive example is available at:

```text
docs/snippets/twinalyze-main.example.ts
```

## Direct identify calls

```text
src/app/pages/signup.component.ts
src/app/pages/login.component.ts
src/app/pages/testing-lab.component.ts
```

Each file directly imports:

```ts
import TwinalyzeAnalytics from '@twinalyze/web-analytics';
```

Email is the first `identify()` argument and becomes the Twinalyze `userId`.

## Direct manual events

```text
src/app/services/cart.service.ts
  addToCart

src/app/pages/cart.component.ts
  beginCheckout

src/app/pages/checkout.component.ts
  purchaseCompleted

src/app/pages/testing-lab.component.ts
  testingLabAction or a custom event name
```

There is no analytics helper function or analytics service.

## Notifications

Permission UI:

```text
src/app/pages/testing-lab.component.ts
```

Worker:

```text
public/twinalyze-fcm-sw.js
```

Browser URL:

```text
http://localhost:4200/twinalyze-fcm-sw.js
```
