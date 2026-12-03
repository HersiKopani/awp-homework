// E6 (Lectures 2 and 3): order report from nested JSON
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { dirname } from "node:path";

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
    this.status = 404;
  }
}

// 1. total of one order: destructure { items } in the parameter, use reduce
//    orderTotal(orders[0]) -> 52.3
export const orderTotal = ({ items }) =>
  items.reduce((total, { price, qty }) => total + price * qty, 0);

// 2. one line per order that is NOT cancelled
//    "#3 Era Leka (Tirana) [VIP]: 80.00 EUR"
//    hint: ({ id, customer: { name, city, vip }, ...order }) => ...
export const summary = (orders) => orders
  .filter(({ status }) => status !== "cancelled")
  .map(({ id, customer: { name, city, vip }, ...order }) => {
    const badge = vip ? " [VIP]" : "";
    return `#${id} ${name} (${city})${badge}: ${orderTotal(order).toFixed(2)} EUR`;
  });

// 3. best sellers (not cancelled): flatMap the items, count qty per sku in a Map,
//    highest first -> [ [ 'TS-303', 4 ], [ 'BK-101', 3 ], [ 'MG-202', 2 ] ]
export function bestSellers(orders) {
  const items = orders
    .filter(({ status }) => status !== "cancelled")
    .flatMap(({ items }) => items);

  const quantities = new Map();
  for (const { sku, qty } of items) {
    quantities.set(sku, (quantities.get(sku) ?? 0) + qty);
  }
  return [...quantities].toSorted(([, a], [, b]) => b - a);
}

// 4. number of orders per city with Object.groupBy -> { Tirana: 2, Durres: 1, Vlore: 1 }
export const ordersByCity = (orders) => {
  const groups = Object.groupBy(orders, ({ customer }) => customer.city);
  return Object.fromEntries(Object.entries(groups).map(([city, cityOrders]) => [city, cityOrders.length]));
};

// 5. return a NEW array where order `id` has status "shipped";
//    the original array and objects must not change (use map + spread)
export const markShipped = (orders, id) =>
  orders.map((order) => order.id === id ? { ...order, status: "shipped" } : order);

// 6. return the order, or throw new NotFoundError("Order 99 not found")
export function findOrder(orders, id) {
  const order = orders.find((order) => order.id === id);
  if (!order) throw new NotFoundError(`Order ${id} not found`);
  return order;
}

// 7. save as JSON (2-space indent); load it back with a reviver
//    that turns every "date" value into a Date object
export async function saveOrders(orders, file) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(orders, null, 2), "utf8");
}

export async function loadOrders(file) {
  const json = await readFile(file, "utf8");
  return JSON.parse(json, (key, value) => key === "date" ? new Date(value) : value);
}
