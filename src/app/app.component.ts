import { Component, inject } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

import { AuthService } from './services/auth.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
  template: `
    <header class="site-header">
      <a
        class="brand"
        routerLink="/"
        aria-label="Velora Market home"
      >
        <span class="brand-mark">V</span>
        <span>
          VELORA
          <small>MARKET</small>
        </span>
      </a>

      <nav aria-label="Primary navigation">
        <a
          routerLink="/"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{
            exact: true
          }"
        >
          Home
        </a>

        <a
          routerLink="/products"
          routerLinkActive="active"
        >
          Shop
        </a>

        <a
          routerLink="/testing-lab"
          routerLinkActive="active"
        >
          Testing Lab
        </a>
      </nav>

      <div class="header-actions">
        @if (auth.user()) {
          <a routerLink="/account">
            {{ auth.user()!.name }}
          </a>
        } @else {
          <a routerLink="/login">Login</a>
        }

        <a
          class="cart-link"
          routerLink="/cart"
        >
          Cart
          <span>{{ cart.count() }}</span>
        </a>
      </div>
    </header>

    <main>
      <router-outlet />
    </main>

    <footer>
      <div>
        <a
          class="footer-brand"
          routerLink="/"
        >
          VELORA MARKET
        </a>
        <p>
          Angular ecommerce test store for
          Twinalyze npm events, identity,
          routing, and notification testing.
        </p>
      </div>

      <div class="footer-links">
        <a routerLink="/products">Catalog</a>
        <a routerLink="/testing-lab">
          Testing Lab
        </a>
        <a
          href="/downloads/velora-test-download.zip"
          download
        >
          Test download
        </a>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }

    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      min-height: 76px;
      padding: 0 max(20px, 6vw);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 28px;
      background: rgba(255, 253, 250, .92);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(18px);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 11px;
      color: var(--ink);
      font-weight: 900;
      letter-spacing: -.04em;
    }

    .brand small {
      display: block;
      margin-top: -3px;
      color: var(--muted);
      font-size: 9px;
      letter-spacing: .24em;
    }

    .brand-mark {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: 12px;
      background: var(--ink);
      color: white;
      font-family: Georgia, serif;
      font-size: 20px;
    }

    nav,
    .header-actions {
      display: flex;
      align-items: center;
      gap: 22px;
    }

    nav a {
      color: var(--muted);
      font-size: 14px;
    }

    nav a.active {
      color: var(--ink);
      font-weight: 800;
    }

    .header-actions > a {
      color: var(--ink);
      font-size: 14px;
    }

    .cart-link {
      padding: 10px 14px;
      border-radius: 999px;
      background: var(--ink);
      color: white !important;
    }

    .cart-link span {
      margin-left: 7px;
      padding: 2px 7px;
      border-radius: 999px;
      background: rgba(255,255,255,.2);
    }

    main {
      min-height: calc(100vh - 250px);
    }

    footer {
      margin-top: 72px;
      padding: 54px max(24px, 7vw);
      display: flex;
      justify-content: space-between;
      gap: 40px;
      background: var(--ink);
      color: white;
    }

    footer p {
      max-width: 540px;
      color: #a9b0bd;
      line-height: 1.7;
    }

    .footer-brand {
      color: white;
      font-weight: 900;
      letter-spacing: .04em;
    }

    .footer-links {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
      align-content: flex-start;
    }

    .footer-links a {
      color: #d8dce3;
    }

    @media (max-width: 820px) {
      nav {
        display: none;
      }

      .site-header {
        padding: 0 16px;
      }

      .header-actions {
        gap: 10px;
      }

      footer {
        display: block;
      }

      .footer-links {
        margin-top: 28px;
      }
    }

    @media (max-width: 500px) {
      .header-actions > a:not(.cart-link) {
        display: none;
      }
    }
  `],
})
export class AppComponent {
  readonly cart = inject(CartService);
  readonly auth = inject(AuthService);
}
