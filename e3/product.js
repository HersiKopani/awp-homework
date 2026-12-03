import { ValidationError } from "./errors.js";

export class Product {
  #price;

  constructor(sku, name, price) {
    if (typeof sku !== "string" || !/^[A-Z]{2}-\d{3}$/.test(sku)) {
      throw new ValidationError(`Invalid SKU: ${sku}`);
    }
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  get price() {
    return this.#price;
  }

  set price(price) {
    if (!Number.isFinite(price) || price <= 0) {
      throw new ValidationError(`Invalid price: ${price}`);
    }
    this.#price = price;
  }

  toJSON() {
    return { sku: this.sku, name: this.name, price: this.price };
  }

  toString() {
    return `${this.name} (${this.price.toFixed(2)} EUR)`;
  }
}
