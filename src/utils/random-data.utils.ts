import { randomUUID } from 'node:crypto';

export function uniqueEmail(domain = 'example.test'): string {
  return `test-${randomUUID()}@${domain}`;
}

export function uniqueString(prefix = 'test'): string {
  return `${prefix}-${randomUUID()}`;
}
