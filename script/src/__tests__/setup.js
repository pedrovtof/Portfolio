import React from 'react';
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

vi.mock('next/image', () => ({
  default: function MockNextImage(props) {
    const {
      src,
      alt,
      width,
      height,
      className,
      onError,
    } = props;

    return React.createElement('img', {
      src,
      alt: alt || '',
      width,
      height,
      className,
      onError,
    });
  },
}));

class MockIntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: MockIntersectionObserver,
  });

  Object.defineProperty(window, 'scrollTo', {
    writable: true,
    configurable: true,
    value: vi.fn(),
  });
}

afterEach(() => {
  cleanup();
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.clear();
  }
  if (typeof document !== 'undefined') {
    document.documentElement.className = 'dark';
    document.documentElement.lang = 'pt-BR';
  }
  vi.restoreAllMocks();
});
