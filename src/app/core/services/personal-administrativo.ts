import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PersonalAdministrativo {
  idPersonalAdmin?: number;
  nombre: string;
  apellido: string;
  dni: string;
  correo?: string;
  telefono?: string;
  cargo: string;
  estado?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PersonalAdministrativoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/personal-administrativo';

  listar(): Observable<PersonalAdministrativo[]> {
    return this.http.get<PersonalAdministrativo[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<PersonalAdministrativo> {
    return this.http.get<PersonalAdministrativo>(`${this.apiUrl}/${id}`);
  }

  guardar(personal: PersonalAdministrativo): Observable<PersonalAdministrativo> {
    return this.http.post<PersonalAdministrativo>(this.apiUrl, personal);
  }

  actualizar(id: number, personal: PersonalAdministrativo): Observable<PersonalAdministrativo> {
    return this.http.put<PersonalAdministrativo>(`${this.apiUrl}/${id}`, personal);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}