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
  for (let attempt = 1; attempt <= times; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (err.message.startsWith("4") || attempt === times) {
        throw err;
      }
      console.log(`  attempt ${attempt} failed: ${err.message}, retrying`);
      await sleep(delay);
    }
  }
}

export async function loadUser(id) {
  const [user, orders] = await Promise.all([
    retry(() => getUser(id)),
    getOrders(id),
  ]);
  return { ...user, orders };
}

export async function loadDashboard(ids) {
  const results = await Promise.allSettled(ids.map((id) => loadUser(id)));
  const users = [];
  const errors = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      users.push(result.value);
    } else {
      errors.push(result.reason.message);
    }
  }
  return { users, errors };
}
