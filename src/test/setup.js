import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// Server tests run in the node environment, where there is no DOM.
const hasDom = typeof window !== 'undefined';

if (hasDom) {
  // jsdom does not implement scrolling; App calls window.scrollTo on navigation.
  window.scrollTo = () => {};

  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false
    });
  }
}

afterEach(() => {
  if (!hasDom) return;
  cleanup();
  localStorage.clear();
});
