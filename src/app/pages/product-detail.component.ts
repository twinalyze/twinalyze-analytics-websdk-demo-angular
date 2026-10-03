import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  ActivatedRoute,
  RouterLink,
} from '@angular/router';

import { PRODUCTS } from '../data';
import { Product } from '../models';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [
    RouterLink,
    CurrencyPipe,
  ],
  template: `
    @if (product) {
      <section class="detail">
        <div
          class="art"
          [style.background]="product.accent"
        >
          <span>{{ product.icon }}</span>
          <small>{{ product.badge }}</small>
        </div>

        <div class="content">
          <a routerLink="/products">
            ← Back to catalog
          </a>

          <span>{{ product.category }}</span>
          <h1>{{ product.name }}</h1>

          <div class="rating">
            ★ {{ product.rating }} · In stock
          </div>

          <p>{{ product.description }}</p>

          <strong class="price">
            {{ product.price | currency:'USD' }}
          </strong>

          <div class="actions">
            <button
              type="button"
              (click)="add()"
            >
              Add to cart
            </button>

            <a routerLink="/cart">
              View cart
            </a>
          </div>

          <div class="details">
            <div>
              <strong>Free delivery</strong>
              <span>On demo orders over $75</span>
            </div>
            <div>
              <strong>30-day returns</strong>
              <span>Simple test-store policy</span>
            </div>
          </div>
        </div>
      </section>
    } @else {
      <section class="missing">
        <h1>Product not found</h1>
        <a routerLink="/products">
          Return to products
        </a>
      </section>
    }
  `,
  styles: [`
    .detail {
      padding: 72px max(24px, 8vw);
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 70px;
      align-items: center;
    }

    .art {
      position: relative;
      min-height: 590px;
      display: grid;
      place-items: center;
      border-radius: 36px;
    }

    .art > span {
      color: var(--ink);
      font-size: 180px;
    }

    .art small {
      position: absolute;
      top: 24px;
      left: 24px;
      padding: 8px 12px;
      border-radius: 999px;
      background: rgba(255,255,255,.8);
      font-weight: 800;
    }

    .content > a {
      color: var(--muted);
    }

    .content > span {
      display: block;
      margin-top: 48px;
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .18em;
      text-transform: uppercase;
    }

    h1 {
      margin: 10px 0 14px;
      font-size: clamp(50px, 7vw, 82px);
      line-height: .98;
      letter-spacing: -.065em;
    }

    .rating {
      color: #b45309;
      font-weight: 700;
    }

    p {
      max-width: 620px;
      margin: 26px 0;
      color: var(--muted);
      font-size: 18px;
      line-height: 1.75;
    }

    .price {
      display: block;
      font-size: 31px;
    }

    .actions {
      margin: 28px 0;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .actions button,
    .actions a {
      padding: 14px 20px;
      border-radius: 12px;
      font-weight: 800;
    }

    .actions button {
      border: 0;
      background: var(--ink);
      color: white;
      cursor: pointer;
    }

    .actions a {
      border: 1px solid var(--border);
      color: var(--ink);
    }

    .details {
      margin-top: 38px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .details div {
      padding: 17px;
      border: 1px solid var(--border);
      border-radius: 15px;
    }

    .details span {
      display: block;
      margin-top: 4px;
      color: var(--muted);
      font-size: 13px;
    }

    .missing {
      padding: 100px max(24px, 8vw);
      text-align: center;
    }

    @media (max-width: 850px) {
      .detail {
        grid-template-columns: 1fr;
      }

      .art {
        min-height: 430px;
      }
    }
  `],
})
export class ProductDetailComponent {
  private readonly route =
    inject(ActivatedRoute);

  private readonly cart = inject(CartService);

  readonly product: Product | undefined =
    PRODUCTS.find(
      (item) =>
        item.slug ===
        this.route.snapshot.paramMap.get(
          'slug',
        ),
    );

  add(): void {
    if (this.product) {
      this.cart.add(this.product);
    }
  }
}
