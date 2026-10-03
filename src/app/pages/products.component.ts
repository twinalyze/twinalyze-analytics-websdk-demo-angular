import { CurrencyPipe } from '@angular/common';
import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  Router,
  RouterLink,
} from '@angular/router';

import { PRODUCTS } from '../data';
import { Product } from '../models';
import { CartService } from '../services/cart.service';

@Component({
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    CurrencyPipe,
  ],
  template: `
    <section class="page-head">
      <span>VELORA COLLECTION</span>
      <h1>Objects worth keeping.</h1>
      <p>
        Search and browse the complete product
        catalog. The URL query can be used to
        test search-result tracking.
      </p>

      <form
        class="search"
        (ngSubmit)="applySearch()"
      >
        <input
          name="query"
          [ngModel]="query()"
          (ngModelChange)="query.set($event)"
          placeholder="Search products"
        />
        <button type="submit">Search</button>
      </form>
    </section>

    <section class="catalog">
      <div class="catalog-meta">
        <strong>
          {{ filteredProducts().length }}
          products
        </strong>

        @if (query()) {
          <button
            type="button"
            (click)="clearSearch()"
          >
            Clear “{{ query() }}”
          </button>
        }
      </div>

      <div class="grid">
        @for (
          product of filteredProducts();
          track product.id
        ) {
          <article>
            <a
              class="art"
              [style.background]="product.accent"
              [routerLink]="[
                '/products',
                product.slug
              ]"
            >
              <span>{{ product.icon }}</span>
              <small>{{ product.badge }}</small>
            </a>

            <div class="info">
              <span>{{ product.category }}</span>

              <a
                [routerLink]="[
                  '/products',
                  product.slug
                ]"
              >
                <h2>{{ product.name }}</h2>
              </a>

              <p>{{ product.description }}</p>

              <div>
                <strong>
                  {{ product.price | currency:'USD' }}
                </strong>

                <button
                  type="button"
                  (click)="add(product)"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        } @empty {
          <div class="empty">
            No products matched your search.
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .page-head {
      padding: 70px max(24px, 7vw) 42px;
      background:
        linear-gradient(
          135deg,
          #fff7ed,
          #f5f3ff
        );
    }

    .page-head > span {
      color: var(--brand);
      font-size: 12px;
      font-weight: 900;
      letter-spacing: .2em;
    }

    h1 {
      margin: 12px 0;
      font-size: clamp(48px, 7vw, 82px);
      letter-spacing: -.065em;
    }

    .page-head p {
      max-width: 680px;
      color: var(--muted);
      font-size: 17px;
      line-height: 1.7;
    }

    .search {
      max-width: 650px;
      margin-top: 28px;
      display: flex;
      gap: 10px;
    }

    .search input {
      flex: 1;
      padding: 15px 17px;
      border: 1px solid var(--border);
      border-radius: 13px;
      background: white;
      font: inherit;
    }

    .search button {
      border: 0;
      border-radius: 13px;
      padding: 0 23px;
      background: var(--ink);
      color: white;
      font-weight: 800;
    }

    .catalog {
      padding: 42px max(24px, 7vw);
    }

    .catalog-meta {
      margin-bottom: 22px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .catalog-meta button {
      border: 0;
      background: transparent;
      color: var(--brand);
      cursor: pointer;
    }

    .grid {
      display: grid;
      grid-template-columns:
        repeat(3, minmax(0, 1fr));
      gap: 22px;
    }

    article {
      overflow: hidden;
      border: 1px solid var(--border);
      border-radius: 24px;
      background: white;
    }

    .art {
      position: relative;
      height: 300px;
      display: grid;
      place-items: center;
    }

    .art > span {
      color: var(--ink);
      font-size: 104px;
    }

    .art small {
      position: absolute;
      top: 16px;
      left: 16px;
      padding: 7px 11px;
      border-radius: 999px;
      background: rgba(255,255,255,.8);
      color: var(--ink);
      font-weight: 800;
    }

    .info {
      padding: 20px;
    }

    .info > span {
      color: var(--brand);
      font-size: 11px;
      font-weight: 900;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    h2 {
      margin: 8px 0;
      color: var(--ink);
      font-size: 23px;
    }

    .info p {
      min-height: 72px;
      color: var(--muted);
      line-height: 1.6;
    }

    .info > div {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }

    .info button {
      padding: 10px 13px;
      border: 0;
      border-radius: 10px;
      background: var(--ink);
      color: white;
      cursor: pointer;
    }

    .empty {
      grid-column: 1 / -1;
      padding: 70px;
      border: 1px dashed var(--border);
      border-radius: 24px;
      color: var(--muted);
      text-align: center;
    }

    @media (max-width: 940px) {
      .grid {
        grid-template-columns:
          repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 610px) {
      .grid {
        grid-template-columns: 1fr;
      }

      .search {
        display: grid;
      }

      .search button {
        padding: 14px;
      }
    }
  `],
})
export class ProductsComponent {
  private readonly route =
    inject(ActivatedRoute);

  private readonly router = inject(Router);
  private readonly cart = inject(CartService);

  readonly query = signal(
    this.route.snapshot.queryParamMap.get(
      'q',
    ) ?? '',
  );

  readonly filteredProducts = computed(() => {
    const search =
      this.query().trim().toLowerCase();

    if (!search) {
      return PRODUCTS;
    }

    return PRODUCTS.filter((product) =>
      [
        product.name,
        product.category,
        product.description,
      ].some((value) =>
        value.toLowerCase().includes(search),
      ),
    );
  });

  applySearch(): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.query().trim() || null,
      },
      queryParamsHandling: 'merge',
    });
  }

  clearSearch(): void {
    this.query.set('');
    this.applySearch();
  }

  add(product: Product): void {
    this.cart.add(product);
  }
}
