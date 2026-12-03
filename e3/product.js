import { ValidationError } from "./errors.js";

export class Product {
  #price;

  constructor(sku, name, price) {
    if (!/^[A-Z]{2}-\d{3}$/.test(sku)) {
      throw new ValidationError(`Invalid SKU: ${sku}`);
    }
    this.sku = sku;
    this.name = name;
    this.price = price;
  }

  get price() {
    return this.#price;
  }

  set price(value) {
    if (typeof value !== "number" || Number.isNaN(value) || value <= 0) {
      throw new ValidationError(`Invalid price: ${value}`);
    }
    this.#price = value;
  }

  toJSON() {
    return { sku: this.sku, name: this.name, price: this.#price };
  }

  toString() {
    return `${this.name} (${this.#price.toFixed(2)} EUR)`;
  }
}
