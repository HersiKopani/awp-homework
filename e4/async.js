import { getUser, getOrders } from "./api.js";

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export async function retry(fn, { times = 3, delay = 50 } = {}) {
  if (!Number.isInteger(times) || times < 1) {
    throw new RangeError("times must be a positive integer");
  }

  for (let attempt = 1; ; attempt += 1) {
    try {
      return await fn();
    } catch (error) {
      const message = error?.message ?? String(error);
      if (attempt === times || message.startsWith("4")) throw error;
      console.log(`  attempt ${attempt} failed: ${message}, retrying`);
      await sleep(delay);
    }
  }
}

export async function loadUser(id) {
  const [user, orders] = await Promise.all([retry(() => getUser(id)), getOrders(id)]);
  return { ...user, orders };
}

export async function loadDashboard(ids) {
  const results = await Promise.allSettled(ids.map(loadUser));
  const users = [];
  const errors = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      users.push(result.value);
    } else {
      errors.push(result.reason?.message ?? String(result.reason));
    }
  }
  return { users, errors };
}
