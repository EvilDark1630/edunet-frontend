import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Matricula {
  idMatricula?: number;
  idAlumno: number;
  idCurso: number;
  fechaMatricula: string;
  estado: string;
}

@Injectable({
  providedIn: 'root'
})
export class MatriculaService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/matriculas';

  listar(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Matricula> {
    return this.http.get<Matricula>(`${this.apiUrl}/${id}`);
  }

  guardar(matricula: Matricula): Observable<Matricula> {
    return this.http.post<Matricula>(this.apiUrl, matricula);
  }

  actualizar(id: number, matricula: Matricula): Observable<Matricula> {
    return this.http.put<Matricula>(`${this.apiUrl}/${id}`, matricula);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}