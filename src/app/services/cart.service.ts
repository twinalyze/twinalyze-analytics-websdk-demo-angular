import {
  computed,
  Injectable,
  signal,
} from '@angular/core';

import TwinalyzeAnalytics from '@twinalyze/web-analytics';

import {
  CartItem,
  Product,
} from '../models';

const CART_KEY = 'velora_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly state = signal<CartItem[]>(
    this.readCart(),
  );

  readonly items = this.state.asReadonly();

  readonly count = computed(() =>
    this.state().reduce(
      (total, item) =>
        total + item.quantity,
      0,
    ),
  );

  readonly subtotal = computed(() =>
    this.state().reduce(
      (total, item) =>
        total +
        item.product.price *
          item.quantity,
      0,
    ),
  );

  add(
    product: Product,
    quantity = 1,
  ): void {
    const safeQuantity = Math.max(
      1,
      Math.floor(quantity),
    );

    const items = this.state().map(
      (item) => ({
        ...item,
        product: { ...item.product },
      }),
    );

    const existing = items.find(
      (item) =>
        item.product.id === product.id,
    );

    if (existing) {
      existing.quantity += safeQuantity;
    } else {
      items.push({
        product,
        quantity: safeQuantity,
      });
    }

    this.save(items);

    TwinalyzeAnalytics.track(
      'addToCart',
      {
        productId: product.id,
        productName: product.name,
        category: product.category,
        price: product.price,
        quantity: safeQuantity,
        cartQuantity: this.count(),
        currency: 'USD',
        source: 'velora_angular_npm_store',
      },
    );
  }

  setQuantity(
    productId: number,
    quantity: number,
  ): void {
    const items = this.state()
      .map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity,
            }
          : item,
      )
      .filter((item) => item.quantity > 0);

    this.save(items);
  }

  remove(productId: number): void {
    this.save(
      this.state().filter(
        (item) =>
          item.product.id !== productId,
      ),
    );
  }

  clear(): void {
    this.save([]);
  }

  private save(items: CartItem[]): void {
    this.state.set(items);
    localStorage.setItem(
      CART_KEY,
      JSON.stringify(items),
    );
  }

  private readCart(): CartItem[] {
    try {
      return JSON.parse(
        localStorage.getItem(CART_KEY) ||
          '[]',
      ) as CartItem[];
    } catch {
      return [];
    }
  }
}
