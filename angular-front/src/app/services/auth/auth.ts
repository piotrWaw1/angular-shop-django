import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface LoginResponse {
  refresh: string;
  access: string
}

export interface UserData {
  username: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient)
  user = signal<UserData | undefined | null>(undefined);

  setTokens(data: LoginResponse) {
    localStorage.setItem('accessToken', JSON.stringify(data.access));
    localStorage.setItem('refreshToken', JSON.stringify(data.refresh));
  }

  removeTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

}
