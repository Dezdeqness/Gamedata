import type { KeyValueStorage } from './storage';

export class InMemoryStorage implements KeyValueStorage {
  private readonly store = new Map<string, string>();

  getString(key: string): string | undefined {
    return this.store.get(key);
  }

  set(key: string, value: string): void {
    this.store.set(key, value);
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  contains(key: string): boolean {
    return this.store.has(key);
  }

  getAllKeys(): string[] {
    return [...this.store.keys()];
  }

  clearAll(): void {
    this.store.clear();
  }
}
