import fs from "node:fs";
import { NotFoundError } from "../e3/errors.js"; // use wherever the given file is

export const orderTotal = ({ items }) =>
  items.reduce((sum, { price, qty }) => sum + price * qty, 0);

export function summary(orders) {
  return orders
    .filter(({ status }) => status !== "cancelled")
    .map(({ id, customer: { name, city, vip }, ...order }) =>
      `#${id} ${name} (${city})${vip ? " [VIP]" : ""}: ${orderTotal(order).toFixed(2)} EUR`
    );
}

export function bestSellers(orders) {
  const counts = new Map();
  orders
    .filter(({ status }) => status !== "cancelled")
    .flatMap(({ items }) => items)
    .forEach(({ sku, qty }) => counts.set(sku, (counts.get(sku) ?? 0) + qty));
  return [...counts].toSorted(([, a], [, b]) => b - a);
}

export function ordersByCity(orders) {
  const groups = Object.groupBy(orders, ({ customer }) => customer.city);
  return Object.fromEntries(
    Object.entries(groups).map(([city, list]) => [city, list.length])
  );
}

export const markShipped = (orders, id) =>
  orders.map((o) => (o.id === id ? { ...o, status: "shipped" } : o));

export function findOrder(orders, id) {
  const order = orders.find((o) => o.id === id);
  if (!order) throw new NotFoundError(`Order ${id} not found`);
  return order;
}

export const saveOrders = (orders, file) =>
  fs.writeFileSync(file, JSON.stringify(orders, null, 2));

const ISO_DATE = /^\d{4}-\d{2}-\d{2}T/;
export const loadOrders = (file) => {
  const orders = JSON.parse(fs.readFileSync(file, "utf8"));

  return orders.map((order) => ({
    ...order,
    date: new Date(order.date),
  }));
};
