jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

// Offline tests must opt into network mocks. Replacing the lazy native fetch
// shim also prevents Expo modules from loading after Jest has disposed them.
Object.defineProperty(globalThis, 'fetch', {
  configurable: true,
  writable: true,
  value: jest.fn(() => Promise.reject(new Error('Network requests must be mocked in offline tests.'))),
});
