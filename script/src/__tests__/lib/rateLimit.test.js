import { beforeEach, describe, expect, it } from 'vitest';
import { checkRateLimit, resetRateLimitStore } from '@/lib/rateLimit';

describe('rateLimit', () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  it('allows requests up to maxRequests inside the sliding window and blocks excess requests', () => {
    const start = 1_000_000;

    expect(checkRateLimit('10.0.0.1', { maxRequests: 2, windowMs: 60_000, now: start })).toEqual({
      allowed: true,
      remaining: 1,
      retryAfterSeconds: 0,
    });

    expect(checkRateLimit('10.0.0.1', { maxRequests: 2, windowMs: 60_000, now: start + 1000 })).toEqual({
      allowed: true,
      remaining: 0,
      retryAfterSeconds: 0,
    });

    const blocked = checkRateLimit('10.0.0.1', { maxRequests: 2, windowMs: 60_000, now: start + 2000 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    // After the window expires, requests are permitted again
    const recovered = checkRateLimit('10.0.0.1', { maxRequests: 2, windowMs: 60_000, now: start + 61_000 });
    expect(recovered.allowed).toBe(true);
    expect(recovered.remaining).toBe(1);
  });
});
