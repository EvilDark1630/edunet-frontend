import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);

  isReady = false;

  ngOnInit(): void {
    this.isReady = true;
  }

  get usuario() {
    return this.authService.getUsuario();
  }

  get rol() {
    return this.authService.getRol();
  }

  get nombreUsuario(): string {
    return this.usuario?.username ?? '';
  }

  get ultimaConexion(): string {
    return this.usuario?.ultimaConexion ?? '';
  }

  formatearFecha(fecha: string | null): string {
    if (!fecha) return '';

    const date = new Date(fecha);
    const ahora = new Date();

    const dia = date.getDate().toString().padStart(2, '0');
    const mes = (date.getMonth() + 1).toString().padStart(2, '0');
    const anio = date.getFullYear();

    let horas = date.getHours();
    const minutos = date.getMinutes().toString().padStart(2, '0');

    const ampm = horas >= 12 ? 'p. m.' : 'a. m.';

    horas = horas % 12;
    horas = horas ? horas : 12;

    const horaFormateada = horas.toString().padStart(2, '0');
    const fechaBase = `${horaFormateada}:${minutos} ${ampm}`;

    const hoy =
      date.getDate() === ahora.getDate() &&
      date.getMonth() === ahora.getMonth() &&
      date.getFullYear() === ahora.getFullYear();

    const ayerDate = new Date();
    ayerDate.setDate(ahora.getDate() - 1);

    const ayer =
      date.getDate() === ayerDate.getDate() &&
      date.getMonth() === ayerDate.getMonth() &&
      date.getFullYear() === ayerDate.getFullYear();

    if (hoy) return `Hoy ${fechaBase}`;
    if (ayer) return `Ayer ${fechaBase}`;

    return `${dia}/${mes}/${anio} ${fechaBase}`;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}