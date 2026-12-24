import { environment } from '../../config/environment.config';

export function getBaseURL(): string {
  try {
    return new URL(environment.baseURL).toString().replace(/\/$/, '');
  } catch {
    throw new Error(`BASE_URL must be a valid absolute URL; received "${environment.baseURL}"`);
  }
}

export function getRequiredEnvironmentVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Required environment variable ${name} is not set`);
  }
  return value;
}
