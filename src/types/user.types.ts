import type { roles } from '../../config/roles.config';

export type UserRole = (typeof roles)[keyof typeof roles];

export interface User {
  email: string;
  password: string;
  name?: string;
  role?: UserRole;
}
