import type { StateStorage } from 'zustand/middleware';

jest.mock('react-native', () => ({ Platform: { OS: 'web' } }));

const backend = { getItem: jest.fn(), setItem: jest.fn(), removeItem: jest.fn() };
let storage: StateStorage;
let persistConfirmedReset: typeof import('@/utils/storage').persistConfirmedReset;
beforeEach(() => {
  backend.getItem.mockReset().mockReturnValue(null);
  backend.setItem.mockReset();
  backend.removeItem.mockReset();
  Object.defineProperty(globalThis, 'window', { configurable: true, value: { localStorage: backend } });
  jest.isolateModules(() => {
    ({ storage, persistConfirmedReset } = jest.requireActual('@/utils/storage'));
  });
});

test('web storage is safe during server rendering', async () => {
  Object.defineProperty(globalThis, 'window', { configurable: true, value: undefined });
  await expect(storage.getItem('progress')).resolves.toBeNull();
  await expect(storage.setItem('progress', 'value')).resolves.toBeUndefined();
});
test('storage access errors allow progress to continue in memory', async () => {
  backend.getItem.mockImplementation(() => { throw new Error('Storage blocked'); });
  await expect(storage.getItem('progress')).resolves.toBeNull();
  await storage.setItem('progress', 'in-memory');
  expect(await storage.getItem('progress')).toBe('in-memory');
  expect(backend.setItem).not.toHaveBeenCalled();
  await storage.removeItem('progress');
  expect(await storage.getItem('progress')).toBeNull();
});
test('quota errors do not reject state updates', async () => {
  backend.setItem.mockImplementation(() => { throw new Error('Quota exceeded'); });
  await expect(storage.setItem('progress', 'latest')).resolves.toBeUndefined();
  expect(await storage.getItem('progress')).toBe('latest');
});
test('successive writes cannot be reordered by the asynchronous backend', async () => {
  let finishFirst!: () => void;
  backend.setItem.mockImplementationOnce(() => new Promise<void>((resolve) => { finishFirst = resolve; }));
  const first = storage.setItem('progress', 'one');
  const second = storage.setItem('progress', 'two');
  await Promise.resolve();
  expect(backend.setItem).toHaveBeenCalledTimes(1);
  finishFirst();
  await first;
  await second;
  expect(backend.setItem.mock.calls.map((call: string[]) => call[1])).toEqual(['one', 'two']);
});

test('a confirmed reset retries failed storage and restores later persistence', async () => {
  backend.getItem.mockImplementation(() => { throw new Error('Storage blocked'); });
  await storage.getItem('progress');
  await storage.setItem('progress', 'session-only');
  expect(backend.setItem).not.toHaveBeenCalled();
  await expect(persistConfirmedReset('progress', 'cleared')).resolves.toBe(true);
  await storage.setItem('progress', 'new-progress');
  expect(backend.setItem.mock.calls.map((call: string[]) => call[1])).toEqual(['cleared', 'new-progress']);
});

test('a failed confirmed reset reports failure and keeps the cleared in-memory state', async () => {
  backend.setItem.mockImplementation(() => { throw new Error('Storage still blocked'); });
  await expect(persistConfirmedReset('progress', 'cleared')).resolves.toBe(false);
  expect(await storage.getItem('progress')).toBe('cleared');
});

test('a pending write cannot restore old records after a confirmed reset', async () => {
  let finishFirst!: () => void;
  backend.setItem.mockImplementationOnce(() => new Promise<void>((resolve) => { finishFirst = resolve; }));
  const pending = storage.setItem('progress', 'old-records');
  const reset = persistConfirmedReset('progress', 'cleared');
  await Promise.resolve();
  expect(backend.setItem).toHaveBeenCalledTimes(1);
  finishFirst();
  await pending;
  await expect(reset).resolves.toBe(true);
  expect(backend.setItem.mock.calls.map((call: string[]) => call[1])).toEqual(['old-records', 'cleared']);
});
