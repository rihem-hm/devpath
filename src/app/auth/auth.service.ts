import { Injectable } from '@angular/core';

interface User {
  name: string;
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private usersKey = 'devpath-users';
  private currentUserKey = 'devpath-current-user';

  private getUsers(): User[] {
    try {
      return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    } catch {
      return [];
    }
  }

  register(name: string, email: string, password: string): string | null {
    const users = this.getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some(user => user.email === normalizedEmail)) {
      return 'Cette adresse email existe déjà.';
    }

    users.push({
      name: name.trim(),
      email: normalizedEmail,
      password
    });

    localStorage.setItem(this.usersKey, JSON.stringify(users));
    return null;
  }

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();

    const user = this.getUsers().find(
      item => item.email === normalizedEmail && item.password === password
    );

    if (!user) {
      return false;
    }

    localStorage.setItem(
      this.currentUserKey,
      JSON.stringify({
        name: user.name,
        email: user.email
      })
    );

    return true;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.currentUserKey);
  }

  logout(): void {
    localStorage.removeItem(this.currentUserKey);
  }

  getCurrentUser(): { name: string; email: string } | null {
    try {
      return JSON.parse(
        localStorage.getItem(this.currentUserKey) || 'null'
      );
    } catch {
      return null;
    }
  }
}