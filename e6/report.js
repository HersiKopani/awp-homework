// E6 (Lectures 2 and 3): order report from nested JSON
import { writeFile, readFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
    this.status = 404;
  }
}
export const orderTotal = ({ items }) =>
  Number(items.reduce((sum, { price, qty }) => sum + price * qty, 0).toFixed(2));
export const summary = (orders) =>
  orders
    .filter(({ status }) => status !== "cancelled")
    .map(
      ({ id, customer: { name, city, vip }, ...order }) =>
        `#${id} ${name} (${city})${vip ? " [VIP]" : ""}: ${orderTotal(order).toFixed(2)} EUR`
    );
export function bestSellers(orders) {
  const counts = new Map();
  const items = orders
    .filter(({ status }) => status !== "cancelled")
    .flatMap(({ items }) => items);

  for (const { sku, qty } of items) {
    counts.set(sku, (counts.get(sku) ?? 0) + qty);
  }

  return [...counts.entries()].toSorted(([, a], [, b]) => b - a);
}
export const ordersByCity = (orders) => {
  const grouped = Object.groupBy(orders, ({ customer: { city } }) => city);
  return Object.fromEntries(
    Object.entries(grouped).map(([city, list]) => [city, list.length])
  );
};
export const markShipped = (orders, id) =>
  orders.map((order) =>
    order.id === id ? { ...order, status: "shipped" } : order
  );

export function findOrder(orders, id) {
  const order = orders.find((o) => o.id === id);
  if (!order) throw new NotFoundError(`Order ${id} not found`);
  return order;
}
export async function saveOrders(orders, file) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, JSON.stringify(orders, null, 2));
}

export async function loadOrders(file) {
  const text = await readFile(file, "utf8");
  return JSON.parse(text, (key, value) =>
    key === "date" ? new Date(value) : value
  );
}