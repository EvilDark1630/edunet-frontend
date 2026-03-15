import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Nota {
  idNota?: number;
  idAlumno: number;
  idCurso: number;
  tipoEvaluacion: string;
  nota: number;
  fechaRegistro: string;
  observaciones?: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/notas';

  listar(): Observable<Nota[]> {
    return this.http.get<Nota[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Nota> {
    return this.http.get<Nota>(`${this.apiUrl}/${id}`);
  }

  guardar(nota: Nota): Observable<Nota> {
    return this.http.post<Nota>(this.apiUrl, nota);
  }

  actualizar(id: number, nota: Nota): Observable<Nota> {
    return this.http.put<Nota>(`${this.apiUrl}/${id}`, nota);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}