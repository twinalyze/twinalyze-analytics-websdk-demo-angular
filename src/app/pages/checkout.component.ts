import { CurrencyPipe } from '@angular/common';
import {
  Component,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
} from '@angular/router';

import TwinalyzeAnalytics from '@twinalyze/web-analytics';

import { AuthService } from '../services/auth.service';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    CurrencyPipe,
  ],
  template: `
    <section class="page">
      <div>
        <span>SECURE DEMO CHECKOUT</span>
        <h1>Complete your order.</h1>
        <p>
          Submit this form to test form tracking
          and the purchaseCompleted event.
        </p>
      </div>

      @if (completedOrderId()) {
        <div class="success">
          <span>✓</span>
          <h2>Order completed</h2>
          <p>
            Your demo order number is
            <strong>
              {{ completedOrderId() }}
            </strong>.
          </p>
          <a
            class="primary-button"
            routerLink="/products"
          >
            Continue shopping
          </a>
        </div>
      } @else if (cart.items().length) {
        <div class="layout">
          <form (ngSubmit)="completeOrder()">
            <h2>Contact information</h2>

            <label>
              Email
              <input
                name="email"
                type="email"
                [(ngModel)]="email"
                required
              />
            </label>

            <h2>Delivery address</h2>

            <div class="two">
              <label>
                First name
                <input
                  name="firstName"
                  [(ngModel)]="firstName"
                  required
                />
              </label>

              <label>
                Last name
                <input
                  name="lastName"
                  [(ngModel)]="lastName"
                  required
                />
              </label>
            </div>

            <label>
              Address
              <input
                name="address"
                [(ngModel)]="address"
                required
              />
            </label>

            <div class="two">
              <label>
                City
                <input
                  name="city"
                  [(ngModel)]="city"
                  required
                />
              </label>

              <label>
                Postal code
                <input
                  name="postalCode"
                  [(ngModel)]="postalCode"
                  required
                />
              </label>
            </div>

            <button type="submit">
              Complete demo order
            </button>
          </form>

          <aside>
            <h2>Order summary</h2>

            @for (
              item of cart.items();
              track item.product.id
            ) {
              <div class="line">
                <span>
                  {{ item.product.name }}
                  × {{ item.quantity }}
                </span>
                <strong>
                  {{
                    item.product.price *
                    item.quantity
                      | currency:'USD'
                  }}
                </strong>
              </div>
            }

            <div class="total">
              <span>Total</span>
              <strong>
                {{ cart.subtotal() | currency:'USD' }}
              </strong>
            </div>
          </aside>
        </div>
      } @else {
        <div class="empty">
          <h2>Your cart is empty.</h2>
          <a
            class="primary-button"
            routerLink="/products"
          >
            Add products
          </a>
        </div>
      }
    </section>
  `,
  styles: [`
    .page {
      padding: 64px max(24px, 8vw);
    }

    .page > div:first-child > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .18em;
    }

    h1 {
      margin: 10px 0 8px;
      font-size: clamp(48px, 7vw, 76px);
      letter-spacing: -.065em;
    }

    .page > div:first-child > p {
      color: var(--muted);
    }

    .layout {
      margin-top: 38px;
      display: grid;
      grid-template-columns: 1fr 390px;
      gap: 40px;
      align-items: start;
    }

    form {
      padding: 32px;
      border: 1px solid var(--border);
      border-radius: 24px;
      background: white;
    }

    form h2 {
      margin: 0 0 18px;
    }

    form h2:not(:first-child) {
      margin-top: 34px;
    }

    label {
      display: block;
      margin: 15px 0;
      color: #344054;
      font-size: 14px;
      font-weight: 700;
    }

    input {
      width: 100%;
      box-sizing: border-box;
      margin-top: 7px;
      padding: 14px;
      border: 1px solid var(--border);
      border-radius: 11px;
      font: inherit;
    }

    .two {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    form button {
      width: 100%;
      margin-top: 20px;
      padding: 15px;
      border: 0;
      border-radius: 12px;
      background: var(--ink);
      color: white;
      font-weight: 800;
      cursor: pointer;
    }

    aside {
      padding: 28px;
      border-radius: 24px;
      background: var(--soft);
    }

    .line,
    .total {
      padding: 14px 0;
      display: flex;
      justify-content: space-between;
      gap: 18px;
      border-bottom: 1px solid var(--border);
    }

    .line span {
      color: var(--muted);
    }

    .total {
      border-bottom: 0;
      font-size: 20px;
    }

    .success,
    .empty {
      margin-top: 44px;
      padding: 70px 24px;
      border-radius: 28px;
      background: var(--soft);
      text-align: center;
    }

    .success > span {
      width: 72px;
      height: 72px;
      margin: auto;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #dcfce7;
      color: #15803d;
      font-size: 34px;
    }

    .success h2 {
      font-size: 36px;
    }

    .success p,
    .empty p {
      margin-bottom: 28px;
      color: var(--muted);
    }

    @media (max-width: 850px) {
      .layout {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 560px) {
      .two {
        grid-template-columns: 1fr;
        gap: 0;
      }
    }
  `],
})
export class CheckoutComponent {
  readonly cart = inject(CartService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly completedOrderId =
    signal<string | null>(null);

  email =
    this.auth.user()?.email ||
    'customer@example.com';

  firstName =
    this.auth.user()?.name
      .split(' ')[0] || 'Test';

  lastName = 'Customer';
  address = '24 Market Street';
  city = 'Austin';
  postalCode = '78701';

  completeOrder(): void {
    const orderId =
      `VEL-${Date.now().toString().slice(-8)}`;

    const items = this.cart.items();
    const total = this.cart.subtotal();

    TwinalyzeAnalytics.track(
      'purchaseCompleted',
      {
        orderId,
        userId:
          this.auth.user()?.email || this.email,
        revenue: total,
        itemCount: this.cart.count(),
        currency: 'USD',
        source: 'velora_angular_npm_store',
        products: items.map((item) => ({
          productId: item.product.id,
          productName: item.product.name,
          price: item.product.price,
          quantity: item.quantity,
        })),
      },
    );

    this.completedOrderId.set(orderId);
    this.cart.clear();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }

  backToProducts(): void {
    void this.router.navigateByUrl(
      '/products',
    );
  }
}
