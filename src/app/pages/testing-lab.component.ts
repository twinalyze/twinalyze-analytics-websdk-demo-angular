import {
  Component,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';

import TwinalyzeAnalytics from '@twinalyze/web-analytics';

@Component({
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="page">
      <span>SDK TESTING AREA</span>
      <h1>Twinalyze Testing Lab.</h1>
      <p>
        Use these controls to verify direct manual
        events, identify, browser permissions,
        downloads, service-worker availability,
        and scroll-depth tracking.
      </p>

      <div class="status-bar">
        <strong>Current status</strong>
        <span>{{ status() }}</span>
      </div>

      <div class="grid">
        <article>
          <span>01</span>
          <h2>Custom event</h2>
          <p>
            Sends a direct npm SDK track call.
          </p>

          <input
            name="eventName"
            [(ngModel)]="eventName"
          />

          <button
            type="button"
            (click)="sendCustomEvent()"
          >
            Send custom event
          </button>
        </article>

        <article>
          <span>02</span>
          <h2>Identify user</h2>
          <p>
            Uses the entered email as userId.
          </p>

          <input
            name="identifyEmail"
            [(ngModel)]="identifyEmail"
            type="email"
          />

          <button
            type="button"
            (click)="identifyUser()"
          >
            Identify user
          </button>
        </article>

        <article>
          <span>03</span>
          <h2>Notifications</h2>
          <p>
            Browser permission:
            <strong>
              {{ notificationPermission() }}
            </strong>
          </p>

          <button
            type="button"
            (click)="enableNotifications()"
          >
            Enable notifications
          </button>

          <button
            class="secondary"
            type="button"
            (click)="showLocalNotification()"
          >
            Show local test notification
          </button>
        </article>

        <article>
          <span>04</span>
          <h2>FCM worker</h2>
          <p>
            Confirms the root worker URL is
            accessible and registered.
          </p>

          <button
            type="button"
            (click)="checkWorker()"
          >
            Check FCM worker
          </button>

          <a
            href="/twinalyze-fcm-sw.js"
            target="_blank"
            rel="noreferrer"
          >
            Open worker file
          </a>
        </article>

        <article>
          <span>05</span>
          <h2>Download tracking</h2>
          <p>
            Downloads a ZIP file from Angular's
            public folder.
          </p>

          <a
            class="dark-link"
            href="/downloads/velora-test-download.zip"
            download
          >
            Download test ZIP
          </a>
        </article>

        <article>
          <span>06</span>
          <h2>Geolocation</h2>
          <p>
            Test another browser permission
            interaction.
          </p>

          <button
            type="button"
            (click)="requestLocation()"
          >
            Request location
          </button>
        </article>
      </div>

      <div class="scroll-test">
        <div>
          <span>SCROLL DEPTH TEST</span>
          <h2>
            Continue scrolling toward the bottom.
          </h2>
        </div>

        <div class="scroll-marker">↓</div>

        <div>
          <h3>You reached the test area.</h3>
          <p>
            With scrollDepth enabled, the SDK
            should record the configured depth.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page {
      padding: 70px max(24px, 7vw);
    }

    .page > span,
    article > span,
    .scroll-test > div > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .18em;
    }

    h1 {
      margin: 12px 0;
      font-size: clamp(50px, 7vw, 82px);
      letter-spacing: -.065em;
    }

    .page > p {
      max-width: 780px;
      color: var(--muted);
      font-size: 17px;
      line-height: 1.7;
    }

    .status-bar {
      margin-top: 28px;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      gap: 20px;
      border-radius: 14px;
      background: var(--ink);
      color: white;
    }

    .status-bar span {
      color: #cfd4dc;
    }

    .grid {
      margin-top: 26px;
      display: grid;
      grid-template-columns:
        repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    article {
      padding: 24px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: white;
    }

    article h2 {
      margin: 12px 0 8px;
    }

    article p {
      min-height: 52px;
      color: var(--muted);
      line-height: 1.55;
    }

    input {
      width: 100%;
      box-sizing: border-box;
      margin-bottom: 10px;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 10px;
      font: inherit;
    }

    article button,
    .dark-link {
      margin: 4px 4px 4px 0;
      padding: 11px 14px;
      display: inline-block;
      border: 0;
      border-radius: 10px;
      background: var(--ink);
      color: white;
      cursor: pointer;
      font: inherit;
      font-weight: 700;
    }

    article button.secondary,
    article > a:not(.dark-link) {
      background: var(--soft);
      color: var(--ink);
    }

    article > a:not(.dark-link) {
      margin-top: 10px;
      padding: 10px;
      display: inline-block;
      border-radius: 9px;
      font-weight: 700;
    }

    .scroll-test {
      min-height: 1000px;
      margin-top: 40px;
      padding: 50px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      border-radius: 32px;
      background:
        linear-gradient(
          #faf5ff,
          #dbeafe
        );
      text-align: center;
    }

    .scroll-test h2 {
      max-width: 700px;
      font-size: clamp(38px, 6vw, 68px);
      letter-spacing: -.055em;
    }

    .scroll-marker {
      font-size: 90px;
    }

    .scroll-test h3 {
      font-size: 30px;
    }

    .scroll-test p {
      color: var(--muted);
    }

    @media (max-width: 970px) {
      .grid {
        grid-template-columns:
          repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 610px) {
      .grid {
        grid-template-columns: 1fr;
      }

      .status-bar {
        display: grid;
      }

      .scroll-test {
        padding: 32px 18px;
      }
    }
  `],
})
export class TestingLabComponent {
  readonly status = signal('Ready');

  readonly notificationPermission =
    signal(
      typeof Notification === 'undefined'
        ? 'unsupported'
        : Notification.permission,
    );

  eventName = 'testingLabAction';
  identifyEmail = 'lab.user@example.com';

  sendCustomEvent(): void {
    TwinalyzeAnalytics.track(
      this.eventName,
      {
        action: 'demo_button_clicked',
        page: 'testing_lab',
        framework: 'Angular',
        integration: 'npm',
        source: 'velora_angular_npm_store',
        timestamp: new Date().toISOString(),
      },
    );

    this.status.set(
      `Requested event: ${this.eventName}`,
    );
  }

  identifyUser(): void {
    const email =
      this.identifyEmail
        .trim()
        .toLowerCase();

    TwinalyzeAnalytics.identify(
      email,
      {
        email,
        name: 'Testing Lab User',
        accountType: 'tester',
        authenticationEvent:
          'manual_identify',
        source: 'velora_angular_npm_store',
      },
    );

    this.status.set(
      `Requested identify for ${email}`,
    );
  }

  async enableNotifications(): Promise<void> {
    if (
      !('Notification' in window)
    ) {
      this.status.set(
        'Notifications are not supported.',
      );
      return;
    }

    if (
      Notification.permission === 'denied'
    ) {
      this.notificationPermission.set(
        'denied',
      );
      this.status.set(
        'Notifications are blocked. Allow them from browser site settings.',
      );
      return;
    }

    const permission =
      await Notification.requestPermission();

    this.notificationPermission.set(
      permission,
    );

    this.status.set(
      `Notification permission: ${permission}`,
    );
  }

  async showLocalNotification(): Promise<void> {
    if (
      Notification.permission !==
      'granted'
    ) {
      this.status.set(
        'Allow notifications first.',
      );
      return;
    }

    try {
      const registration =
        await navigator.serviceWorker.ready;

      await registration.showNotification(
        'Velora notification test',
        {
          body:
            'The browser permission and service worker are working.',
          icon: '/favicon.svg',
          data: {
            clickURL: '/testing-lab',
          },
        },
      );

      this.status.set(
        'Local test notification displayed.',
      );
    } catch (error) {
      new Notification(
        'Velora notification test',
        {
          body:
            'Browser permission is working.',
          icon: '/favicon.svg',
        },
      );

      this.status.set(
        `Browser notification displayed: ${String(error)}`,
      );
    }
  }

  async checkWorker(): Promise<void> {
    if (
      !('serviceWorker' in navigator)
    ) {
      this.status.set(
        'Service workers are unsupported.',
      );
      return;
    }

    try {
      const response = await fetch(
        '/twinalyze-fcm-sw.js',
        {
          cache: 'no-store',
        },
      );

      const registrations =
        await navigator.serviceWorker
          .getRegistrations();

      const registered =
        registrations.some(
          (registration) =>
            registration.active?.scriptURL
              .includes(
                'twinalyze-fcm-sw.js',
              ) ||
            registration.installing?.scriptURL
              .includes(
                'twinalyze-fcm-sw.js',
              ) ||
            registration.waiting?.scriptURL
              .includes(
                'twinalyze-fcm-sw.js',
              ),
        );

      this.status.set(
        response.ok
          ? `Worker URL: ${response.status}; registered: ${registered}`
          : `Worker URL failed: ${response.status}`,
      );
    } catch (error) {
      this.status.set(
        `Worker check failed: ${String(error)}`,
      );
    }
  }

  requestLocation(): void {
    if (!navigator.geolocation) {
      this.status.set(
        'Geolocation is unsupported.',
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        this.status.set(
          'Geolocation permission allowed.',
        );
      },
      (error) => {
        this.status.set(
          `Geolocation: ${error.message}`,
        );
      },
    );
  }
}
