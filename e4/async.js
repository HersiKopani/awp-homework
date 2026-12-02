import { getUser, getOrders } from "./api.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timeout after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

export async function retry(fn, { times = 3, delay = 50 } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (err) {
      // never retry 4xx errors, and give up after the last attempt
      if (err.message.startsWith("4") || attempt >= times) throw err;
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
  return {
    users: results.filter((r) => r.status === "fulfilled").map((r) => r.value),
    errors: results.filter((r) => r.status === "rejected").map((r) => r.reason.message),
  };
}
