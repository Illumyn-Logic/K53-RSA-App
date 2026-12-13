import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { useSyncExternalStore } from 'react';
import type { StateStorage } from 'zustand/middleware';

let unavailable = false;
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

export function markStorageUnavailable() {
  if (unavailable) return;
  unavailable = true;
  listeners.forEach((listener) => listener());
}

export function useStorageUnavailable() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => unavailable,
    () => false,
  );
}

const backend: StateStorage = Platform.OS === 'web' ? {
  getItem: (key) => typeof window === 'undefined' ? null : window.localStorage.getItem(key),
  setItem: (key, value) => { if (typeof window !== 'undefined') window.localStorage.setItem(key, value); },
  removeItem: (key) => { if (typeof window !== 'undefined') window.localStorage.removeItem(key); },
} : AsyncStorage;

// Serialize writes so a slow native write cannot restore an older snapshot.
let writes: Promise<void> = Promise.resolve();

// Only an explicit, confirmed reset may replace saved data after an error.
// Keep it in the same queue so an older pending write cannot undo the reset.
export function persistConfirmedReset(key: string, value: string): Promise<boolean> {
  memory.set(key, value);
  const reset = writes.then(async () => {
    try {
      await backend.setItem(key, value);
      if (unavailable) {
        unavailable = false;
        listeners.forEach((listener) => listener());
      }
      return true;
    } catch {
      markStorageUnavailable();
      return false;
    }
  });
  writes = reset.then(() => undefined);
  return reset;
}

export const storage: StateStorage = {
  async getItem(key) {
    if (unavailable) return memory.get(key) ?? null;
    try {
      await writes;
      const value = await backend.getItem(key);
      if (value !== null) memory.set(key, value);
      return value;
    } catch {
      markStorageUnavailable();
      return memory.get(key) ?? null;
    }
  },
  setItem(key, value) {
    memory.set(key, value);
    writes = writes.then(async () => {
      if (unavailable) return;
      try { await backend.setItem(key, value); } catch { markStorageUnavailable(); }
    });
    return writes;
  },
  removeItem(key) {
    memory.delete(key);
    writes = writes.then(async () => {
      if (unavailable) return;
      try { await backend.removeItem(key); } catch { markStorageUnavailable(); }
    });
    return writes;
  },
};
