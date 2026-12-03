import { Product } from "./product.js";
import { ValidationError, NotFoundError } from "./errors.js";

export class Cart {
  static DISCOUNTS = { STUDENT10: 0.1, BLACKFRIDAY: 0.25 };
  #items = new Map(); // sku -> { product, qty }
  #discount = 0;

  add(product, qty = 1) {
    if (!Number.isInteger(qty) || qty < 1) {
      throw new ValidationError(`Invalid quantity: ${qty}`);
    }

    const item = this.#items.get(product.sku);
    if (item) {
      item.qty += qty;
    } else {
      this.#items.set(product.sku, { product, qty });
    }
    return this;
  }

  remove(sku) {
    if (!this.#items.delete(sku)) throw new NotFoundError(`Not in cart: ${sku}`);
    return this;
  }

  applyDiscount(code) {
    if (!Object.hasOwn(Cart.DISCOUNTS, code)) {
      throw new ValidationError(`Unknown code: ${code}`);
    }
    this.#discount = Cart.DISCOUNTS[code];
    return this;
  }

  get count() {
    let count = 0;
    for (const { qty } of this.#items.values()) count += qty;
    return count;
  }

  get total() {
    let subtotal = 0;
    for (const { product, qty } of this.#items.values()) subtotal += product.price * qty;
    return Number((subtotal * (1 - this.#discount)).toFixed(2));
  }

  toJSON() {
    const items = [...this.#items.values()].map(({ product, qty }) => ({ ...product.toJSON(), qty }));
    return { items, discount: this.#discount };
  }

  static fromJSON({ items, discount }) {
    const cart = new Cart();
    for (const { sku, name, price, qty } of items) {
      cart.add(new Product(sku, name, price), qty);
    }
    cart.#discount = discount;
    return cart;
  }
}
