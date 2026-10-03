import {
  Injectable,
  signal,
} from '@angular/core';

import { StoreUser } from '../models';

const USER_KEY = 'velora_current_user';
const USERS_KEY = 'velora_users';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly state = signal<StoreUser | null>(
    this.readCurrentUser(),
  );

  readonly user = this.state.asReadonly();

  signup(name: string, email: string): StoreUser {
    const normalizedEmail =
      email.trim().toLowerCase();

    const sessionUser: StoreUser = {
      id: `velora_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      createdAt: new Date().toISOString(),
    };

    const users = this.readUsers();
    const withoutExisting = users.filter(
      (user) => user.email !== normalizedEmail,
    );

    localStorage.setItem(
      USERS_KEY,
      JSON.stringify([
        ...withoutExisting,
        sessionUser,
      ]),
    );

    this.setCurrentUser(sessionUser);
    return sessionUser;
  }

  login(email: string): StoreUser {
    const normalizedEmail =
      email.trim().toLowerCase();

    const savedUser = this.readUsers().find(
      (user) => user.email === normalizedEmail,
    );

    const sessionUser: StoreUser = {
      ...(savedUser ?? {
        id: `velora_${Date.now()}`,
        name:
          normalizedEmail
            .split('@')[0]
            ?.replace(/[._-]/g, ' ') ||
          'Velora Customer',
        email: normalizedEmail,
        createdAt: new Date().toISOString(),
      }),
      lastLoginAt: new Date().toISOString(),
    };

    this.setCurrentUser(sessionUser);
    return sessionUser;
  }

  logout(): void {
    this.state.set(null);
    localStorage.removeItem(USER_KEY);
  }

  private setCurrentUser(user: StoreUser): void {
    this.state.set(user);
    localStorage.setItem(
      USER_KEY,
      JSON.stringify(user),
    );
  }

  private readCurrentUser(): StoreUser | null {
    try {
      return JSON.parse(
        localStorage.getItem(USER_KEY) || 'null',
      ) as StoreUser | null;
    } catch {
      return null;
    }
  }

  private readUsers(): StoreUser[] {
    try {
      return JSON.parse(
        localStorage.getItem(USERS_KEY) || '[]',
      ) as StoreUser[];
    } catch {
      return [];
    }
  }
}
