import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  error = '';

  iniciarSesion(): void {
    this.error = '';

    this.authService
      .login({
        username: this.username,
        password: this.password,
      })
      .subscribe({
        next: (response) => {
          if (response.rol === 'ADMIN' || response.rol === 'ADMINISTRATIVO') {
            this.router.navigate(['/']);
          } else if (response.rol === 'DOCENTE') {
            this.router.navigate(['/dashboard-docente']);
          } else if (response.rol === 'ALUMNO') {
            this.router.navigate(['/dashboard-alumno']);
          } else {
            this.router.navigate(['/']);
          }
        },
        error: (err: any) => {
          this.error = typeof err.error === 'string' ? err.error : 'Error al iniciar sesión';
        },
      });
  }
}
