import { Product } from "./product.js";
import { ValidationError, NotFoundError } from "./errors.js";

export class Cart {
  // If your original file had more codes, keep them here.
  static DISCOUNTS = { STUDENT10: 0.1 };

  #items = new Map(); // sku -> { product, qty }
  #discount = null;   // the discount code, or null

  add(product, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) {
      throw new ValidationError(`Invalid quantity: ${qty}`);
    }
    const line = this.#items.get(product.sku);
    if (line) line.qty += qty;
    else this.#items.set(product.sku, { product, qty });
    return this;
  }

  remove(sku) {
    if (!this.#items.delete(sku)) {
      throw new NotFoundError(`Not in cart: ${sku}`);
    }
    return this;
  }

  applyDiscount(code) {
    if (!Object.hasOwn(Cart.DISCOUNTS, code)) {
      throw new ValidationError(`Unknown code: ${code}`);
    }
    this.#discount = code;
    return this;
  }

  get count() {
    return [...this.#items.values()].reduce((sum, { qty }) => sum + qty, 0);
  }

  get total() {
    const sum = [...this.#items.values()].reduce(
      (s, { product, qty }) => s + product.price * qty,
      0
    );
    let rate = this.#discount === null ? 0 : Cart.DISCOUNTS[this.#discount];
    if (rate > 1) rate /= 100; // 10 -> 0.1
    return Math.round(sum * (1 - rate) * 100) / 100;
  }

  toJSON() {
    return {
      items: [...this.#items.values()].map(({ product, qty }) => ({
        ...product.toJSON(),
        qty,
      })),
      discount: this.#discount,
    };
  }

  static fromJSON({ items, discount }) {
    const cart = new Cart();
    for (const { sku, name, price, qty } of items) {
      cart.add(new Product(sku, name, price), qty);
    }
    if (discount) cart.applyDiscount(discount);
    return cart;
  }
}
