/**
 * Lightweight in-memory sliding-window rate limiter used to protect
 * API endpoints against burst abuse while remaining deterministic in tests.
 */

const DEFAULT_WINDOW_MS = 60 * 1000;
const DEFAULT_MAX_REQUESTS = 5;

const requestBuckets = new Map();

/**
 * Checks whether a client identifier is within the allowed rate limit window
 * and records the current attempt when permitted.
 *
 * @param {string} clientKey - Client IP address or session key.
 * @param {object} [options] - Optional rate limit configuration.
 * @param {number} [options.maxRequests=5] - Maximum requests allowed inside the window.
 * @param {number} [options.windowMs=60000] - Sliding window size in milliseconds.
 * @param {number} [options.now=Date.now()] - Current epoch timestamp in milliseconds.
 * @returns {{ allowed: boolean, remaining: number, retryAfterSeconds: number }} Quota decision.
 */
export function checkRateLimit(
  clientKey,
  {
    maxRequests = DEFAULT_MAX_REQUESTS,
    windowMs = DEFAULT_WINDOW_MS,
    now = Date.now(),
  } = {}
) {
  const key = clientKey || 'anonymous';
  const windowStart = now - windowMs;
  const previousTimestamps = requestBuckets.get(key) || [];
  const activeTimestamps = previousTimestamps.filter((ts) => ts > windowStart);

  if (activeTimestamps.length >= maxRequests) {
    const oldestActive = activeTimestamps[0];
    const retryAfterMs = Math.max(1000, oldestActive + windowMs - now);
    requestBuckets.set(key, activeTimestamps);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }

  activeTimestamps.push(now);
  requestBuckets.set(key, activeTimestamps);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - activeTimestamps.length),
    retryAfterSeconds: 0,
  };
}

/**
 * Clears all tracked rate-limit buckets. Intended for test isolation.
 */
export function resetRateLimitStore() {
  requestBuckets.clear();
}
