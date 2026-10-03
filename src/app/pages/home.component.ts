import {
  CurrencyPipe,
  SlicePipe,
} from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PRODUCTS } from '../data';
import { Product } from '../models';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [
    RouterLink,
    CurrencyPipe,
    SlicePipe,
  ],
  template: `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">
          SMALL DETAILS. BETTER DAYS.
        </span>

        <h1>
          Everyday objects,
          <em>thoughtfully selected.</em>
        </h1>

        <p>
          Discover modern essentials for your
          desk, home, and daily routine. This
          storefront is also built to test
          Twinalyze analytics in Angular.
        </p>

        <div class="hero-actions">
          <a
            class="primary-button"
            routerLink="/products"
          >
            Explore collection
          </a>

          <a
            class="text-button"
            routerLink="/testing-lab"
          >
            Open Testing Lab →
          </a>
        </div>

        <div class="hero-stats">
          <div>
            <strong>8</strong>
            <span>Curated products</span>
          </div>
          <div>
            <strong>4.7</strong>
            <span>Average rating</span>
          </div>
          <div>
            <strong>24h</strong>
            <span>Demo dispatch</span>
          </div>
        </div>
      </div>

      <div class="hero-visual">
        <div class="visual-orbit orbit-one"></div>
        <div class="visual-orbit orbit-two"></div>
        <div class="hero-product">
          <span>◐</span>
          <small>VELORA EDIT</small>
          <strong>Aurora Lamp</strong>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">
            TRENDING NOW
          </span>
          <h2>Made for modern routines.</h2>
        </div>

        <a routerLink="/products">
          View all products →
        </a>
      </div>

      <div class="product-grid">
        @for (
          product of products | slice:0:4;
          track product.id
        ) {
          <article class="product-card">
            <a
              class="product-art"
              [style.background]="product.accent"
              [routerLink]="[
                '/products',
                product.slug
              ]"
            >
              <span>{{ product.icon }}</span>
              <small>{{ product.badge }}</small>
            </a>

            <div class="product-info">
              <span>{{ product.category }}</span>

              <a
                [routerLink]="[
                  '/products',
                  product.slug
                ]"
              >
                <h3>{{ product.name }}</h3>
              </a>

              <div class="price-line">
                <strong>
                  {{ product.price | currency:'USD' }}
                </strong>
                <button
                  type="button"
                  (click)="add(product)"
                >
                  Add
                </button>
              </div>
            </div>
          </article>
        }
      </div>
    </section>

    <section class="feature-band">
      <div>
        <span>01</span>
        <h3>SPA routing</h3>
        <p>
          Navigate between Angular routes and
          verify automatic page views.
        </p>
      </div>

      <div>
        <span>02</span>
        <h3>Manual events</h3>
        <p>
          Add-to-cart, checkout, purchase, and
          custom events are already placed.
        </p>
      </div>

      <div>
        <span>03</span>
        <h3>Identity</h3>
        <p>
          Signup and login directly call identify
          with email as the user ID.
        </p>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 680px;
      padding: 70px max(24px, 7vw);
      display: grid;
      grid-template-columns: 1.04fr .96fr;
      gap: 56px;
      align-items: center;
      overflow: hidden;
    }

    .eyebrow {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .2em;
    }

    h1 {
      max-width: 760px;
      margin: 18px 0 24px;
      font-size: clamp(54px, 7vw, 98px);
      line-height: .94;
      letter-spacing: -.07em;
    }

    h1 em {
      display: block;
      color: var(--brand);
      font-family: Georgia, serif;
      font-weight: 400;
    }

    .hero-copy > p {
      max-width: 620px;
      color: var(--muted);
      font-size: 18px;
      line-height: 1.75;
    }

    .hero-actions {
      margin-top: 34px;
      display: flex;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
    }

    .text-button {
      color: var(--ink);
      font-weight: 800;
    }

    .hero-stats {
      margin-top: 54px;
      display: flex;
      gap: 38px;
      flex-wrap: wrap;
    }

    .hero-stats div {
      display: grid;
      gap: 4px;
    }

    .hero-stats strong {
      font-size: 24px;
    }

    .hero-stats span {
      color: var(--muted);
      font-size: 13px;
    }

    .hero-visual {
      position: relative;
      min-height: 520px;
      display: grid;
      place-items: center;
      border-radius: 42px;
      background:
        radial-gradient(
          circle at 25% 20%,
          #fff7cc,
          transparent 26%
        ),
        linear-gradient(
          145deg,
          #efdffc,
          #c7e4ff
        );
      overflow: hidden;
    }

    .visual-orbit {
      position: absolute;
      border: 1px solid rgba(17,24,39,.18);
      border-radius: 50%;
    }

    .orbit-one {
      width: 430px;
      height: 430px;
    }

    .orbit-two {
      width: 280px;
      height: 280px;
    }

    .hero-product {
      position: relative;
      z-index: 2;
      width: 250px;
      height: 330px;
      padding: 30px;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      border-radius: 32px;
      background: rgba(255,255,255,.76);
      box-shadow: 0 35px 80px rgba(75,85,99,.2);
      backdrop-filter: blur(16px);
      transform: rotate(-6deg);
    }

    .hero-product > span {
      margin: auto;
      font-size: 130px;
      color: var(--brand);
    }

    .hero-product small {
      color: var(--muted);
      letter-spacing: .15em;
    }

    .hero-product strong {
      margin-top: 5px;
      font-size: 25px;
    }

    .section {
      padding: 54px max(24px, 7vw);
    }

    .section-heading {
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: end;
      gap: 24px;
    }

    .section-heading h2 {
      margin: 10px 0 0;
      font-size: clamp(36px, 5vw, 58px);
      letter-spacing: -.05em;
    }

    .section-heading > a {
      color: var(--ink);
      font-weight: 800;
    }

    .product-grid {
      display: grid;
      grid-template-columns:
        repeat(4, minmax(0, 1fr));
      gap: 18px;
    }

    .product-card {
      overflow: hidden;
      border: 1px solid var(--border);
      border-radius: 24px;
      background: white;
    }

    .product-art {
      position: relative;
      height: 270px;
      display: grid;
      place-items: center;
      color: var(--ink);
    }

    .product-art > span {
      font-size: 96px;
    }

    .product-art small {
      position: absolute;
      top: 16px;
      left: 16px;
      padding: 7px 10px;
      border-radius: 999px;
      background: rgba(255,255,255,.78);
      color: var(--ink);
      font-weight: 800;
    }

    .product-info {
      padding: 18px;
    }

    .product-info > span {
      color: var(--muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: .12em;
    }

    .product-info h3 {
      margin: 8px 0 18px;
      color: var(--ink);
      font-size: 19px;
    }

    .price-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .price-line button {
      width: 42px;
      height: 42px;
      border: 0;
      border-radius: 50%;
      background: var(--ink);
      color: white;
      cursor: pointer;
    }

    .feature-band {
      margin: 58px max(24px, 7vw);
      padding: 42px;
      display: grid;
      grid-template-columns:
        repeat(3, minmax(0, 1fr));
      gap: 34px;
      border-radius: 30px;
      background: var(--ink);
      color: white;
    }

    .feature-band span {
      color: #a78bfa;
      font-weight: 900;
    }

    .feature-band h3 {
      margin: 14px 0 8px;
      font-size: 22px;
    }

    .feature-band p {
      color: #a9b0bd;
      line-height: 1.7;
    }

    @media (max-width: 1050px) {
      .product-grid {
        grid-template-columns:
          repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 860px) {
      .hero {
        grid-template-columns: 1fr;
      }

      .hero-visual {
        min-height: 430px;
      }

      .feature-band {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .hero {
        padding-top: 46px;
      }

      .product-grid {
        grid-template-columns: 1fr;
      }

      .section-heading {
        display: block;
      }

      .section-heading > a {
        display: inline-block;
        margin-top: 16px;
      }
    }
  `],
})
export class HomeComponent {
  readonly products = PRODUCTS;
  private readonly cart = inject(CartService);

  add(product: Product): void {
    this.cart.add(product);
  }
}
