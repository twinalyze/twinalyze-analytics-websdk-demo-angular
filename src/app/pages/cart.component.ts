import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  Router,
  RouterLink,
} from '@angular/router';

import TwinalyzeAnalytics from '@twinalyze/web-analytics';

import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [
    RouterLink,
    CurrencyPipe,
  ],
  template: `
    <section class="page">
      <div class="heading">
        <span>YOUR SELECTION</span>
        <h1>Shopping cart.</h1>
      </div>

      @if (cart.items().length) {
        <div class="layout">
          <div class="items">
            @for (
              item of cart.items();
              track item.product.id
            ) {
              <article>
                <div
                  class="thumb"
                  [style.background]="
                    item.product.accent
                  "
                >
                  {{ item.product.icon }}
                </div>

                <div class="info">
                  <span>
                    {{ item.product.category }}
                  </span>
                  <h2>{{ item.product.name }}</h2>
                  <strong>
                    {{
                      item.product.price
                        | currency:'USD'
                    }}
                  </strong>
                </div>

                <div class="quantity">
                  <button
                    type="button"
                    (click)="change(
                      item.product.id,
                      item.quantity - 1
                    )"
                  >
                    −
                  </button>

                  <span>{{ item.quantity }}</span>

                  <button
                    type="button"
                    (click)="change(
                      item.product.id,
                      item.quantity + 1
                    )"
                  >
                    +
                  </button>
                </div>

                <button
                  class="remove"
                  type="button"
                  (click)="cart.remove(
                    item.product.id
                  )"
                >
                  Remove
                </button>
              </article>
            }
          </div>

          <aside>
            <span>ORDER SUMMARY</span>

            <div>
              <p>Subtotal</p>
              <strong>
                {{ cart.subtotal() | currency:'USD' }}
              </strong>
            </div>

            <div>
              <p>Shipping</p>
              <strong>Free</strong>
            </div>

            <div class="total">
              <p>Total</p>
              <strong>
                {{ cart.subtotal() | currency:'USD' }}
              </strong>
            </div>

            <button
              type="button"
              (click)="beginCheckout()"
            >
              Continue to checkout
            </button>

            <a routerLink="/products">
              Continue shopping
            </a>
          </aside>
        </div>
      } @else {
        <div class="empty">
          <span>○</span>
          <h2>Your cart is empty.</h2>
          <p>
            Add a product to test the
            addToCart event.
          </p>
          <a
            class="primary-button"
            routerLink="/products"
          >
            Browse products
          </a>
        </div>
      }
    </section>
  `,
  styles: [`
    .page {
      padding: 64px max(24px, 7vw);
    }

    .heading > span,
    aside > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .18em;
    }

    h1 {
      margin: 10px 0 36px;
      font-size: clamp(50px, 7vw, 78px);
      letter-spacing: -.065em;
    }

    .layout {
      display: grid;
      grid-template-columns: 1fr 390px;
      gap: 38px;
      align-items: start;
    }

    article {
      padding: 18px 0;
      display: grid;
      grid-template-columns:
        110px 1fr auto auto;
      gap: 18px;
      align-items: center;
      border-bottom: 1px solid var(--border);
    }

    .thumb {
      width: 110px;
      height: 110px;
      display: grid;
      place-items: center;
      border-radius: 18px;
      font-size: 48px;
    }

    .info > span {
      color: var(--muted);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: .12em;
    }

    h2 {
      margin: 6px 0 12px;
      font-size: 21px;
    }

    .quantity {
      display: flex;
      align-items: center;
      border: 1px solid var(--border);
      border-radius: 999px;
      overflow: hidden;
    }

    .quantity button {
      width: 37px;
      height: 37px;
      border: 0;
      background: transparent;
      cursor: pointer;
    }

    .remove {
      border: 0;
      background: transparent;
      color: #b42318;
      cursor: pointer;
    }

    aside {
      position: sticky;
      top: 105px;
      padding: 28px;
      border-radius: 24px;
      background: var(--soft);
    }

    aside div {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      border-bottom: 1px solid var(--border);
    }

    aside p {
      color: var(--muted);
    }

    aside .total {
      margin-top: 10px;
      border-bottom: 0;
      font-size: 20px;
    }

    aside > button {
      width: 100%;
      margin-top: 18px;
      padding: 15px;
      border: 0;
      border-radius: 12px;
      background: var(--ink);
      color: white;
      font-weight: 800;
      cursor: pointer;
    }

    aside > a {
      display: block;
      margin-top: 16px;
      color: var(--ink);
      text-align: center;
      font-weight: 700;
    }

    .empty {
      padding: 90px 20px;
      border: 1px dashed var(--border);
      border-radius: 28px;
      text-align: center;
    }

    .empty > span {
      display: block;
      color: var(--brand);
      font-size: 86px;
    }

    .empty p {
      margin-bottom: 28px;
      color: var(--muted);
    }

    @media (max-width: 920px) {
      .layout {
        grid-template-columns: 1fr;
      }

      aside {
        position: static;
      }
    }

    @media (max-width: 680px) {
      article {
        grid-template-columns: 82px 1fr;
      }

      .thumb {
        width: 82px;
        height: 82px;
      }

      .quantity,
      .remove {
        grid-column: 2;
        justify-self: start;
      }
    }
  `],
})
export class CartComponent {
  readonly cart = inject(CartService);
  private readonly router = inject(Router);

  change(
    productId: number,
    quantity: number,
  ): void {
    this.cart.setQuantity(
      productId,
      quantity,
    );
  }

  beginCheckout(): void {
    TwinalyzeAnalytics.track(
      'beginCheckout',
      {
        cartValue: this.cart.subtotal(),
        totalQuantity: this.cart.count(),
        itemTypes: this.cart.items().length,
        currency: 'USD',
        source: 'velora_angular_npm_store',
      },
    );

    void this.router.navigateByUrl(
      '/checkout',
    );
  }
}
