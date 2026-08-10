/**
 * Simulated network client.
 *
 * This module stands in for `fetch()` so that every service below is written
 * exactly as it would be against a real REST backend. Swapping the mock for
 * a real API later means changing only the fetch wrapper, never the UI.
 */

const NETWORK_DELAY = 150;

export async function mockFetch<T>(resource: () => T | Promise<T>, delay = NETWORK_DELAY): Promise<T> {
  await new Promise<void>((resolve) => setTimeout(resolve, delay));
  return resource();
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function mockFetchWithError<T>(
  resource: () => T | Promise<T>,
  delay = NETWORK_DELAY
): Promise<T> {
  return mockFetch(async () => {
    const data = await resource();
    return data;
  }, delay);
}

export function delay(ms = NETWORK_DELAY) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}