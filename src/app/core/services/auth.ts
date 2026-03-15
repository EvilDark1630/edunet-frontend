import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  idUsuario: number;
  username: string;
  rol: 'ADMIN' | 'DOCENTE' | 'ALUMNO' | 'ADMINISTRATIVO';
  idRelacionado: number | null;
  correo: string | null;
  estado: boolean;
  ultimaConexion: string | null;
  mensaje: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  private apiUrl = 'http://localhost:8080/api/auth';

  private esNavegador(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, data).pipe(
      tap((response) => {
        if (this.esNavegador()) {
          localStorage.setItem('usuario', JSON.stringify(response));
        }
      })
    );
  }

  logout(): void {
    if (this.esNavegador()) {
      localStorage.removeItem('usuario');
    }
  }

  getUsuario(): LoginResponse | null {
    if (!this.esNavegador()) {
      return null;
    }

    const data = localStorage.getItem('usuario');
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getUsuario();
  }

  getRol(): string | null {
    return this.getUsuario()?.rol ?? null;
  }
}