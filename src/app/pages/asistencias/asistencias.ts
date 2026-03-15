import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Asistencia, AsistenciaService } from '../../core/services/asistencia';
import { Alumno, AlumnoService } from '../../core/services/alumno';
import { Curso, CursoService } from '../../core/services/curso';

@Component({
  selector: 'app-asistencias',
  imports: [CommonModule, FormsModule],
  templateUrl: './asistencias.html',
  styleUrl: './asistencias.css'
})
export class AsistenciasComponent implements OnInit {
  private asistenciaService = inject(AsistenciaService);
  private alumnoService = inject(AlumnoService);
  private cursoService = inject(CursoService);
  private cdr = inject(ChangeDetectorRef);

  asistencias: Asistencia[] = [];
  alumnos: Alumno[] = [];
  cursos: Curso[] = [];

  filtro = '';
  editando = false;
  mostrarFormulario = false;

  asistencia: Asistencia = {
    idAlumno: 0,
    idCurso: 0,
    fecha: '',
    presente: true,
    observacion: ''
  };

  ngOnInit(): void {
    this.listarAsistencias();
    this.cargarAlumnos();
    this.cargarCursos();
  }

  listarAsistencias(): void {
    this.asistenciaService.listar().subscribe({
      next: (data) => {
        this.asistencias = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al listar asistencias', err);
      }
    });
  }

  cargarAlumnos(): void {
    this.alumnoService.listar().subscribe({
      next: (data) => {
        this.alumnos = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error(err)
    });
  }

  cargarCursos(): void {
    this.cursoService.listar().subscribe({
      next: (data) => {
        this.cursos = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error(err)
    });
  }

  guardarAsistencia(): void {
    if (this.editando && this.asistencia.idAsistencia) {
      this.asistenciaService.actualizar(this.asistencia.idAsistencia, this.asistencia).subscribe({
        next: () => {
          this.listarAsistencias();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar asistencia', err)
      });
    } else {
      this.asistenciaService.guardar(this.asistencia).subscribe({
        next: () => {
          this.listarAsistencias();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar asistencia', err)
      });
    }
  }

  editarAsistencia(asistencia: Asistencia): void {
    this.asistencia = { ...asistencia };
    this.editando = true;
    this.mostrarFormulario = true;
  }

  eliminarAsistencia(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar esta asistencia?')) {
      this.asistenciaService.eliminar(id).subscribe({
        next: () => this.listarAsistencias(),
        error: (err: unknown) => console.error('Error al eliminar asistencia', err)
      });
    }
  }

  resetFormulario(): void {
    this.asistencia = {
      idAlumno: 0,
      idCurso: 0,
      fecha: '',
      presente: true,
      observacion: ''
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }

  obtenerNombreAlumno(idAlumno: number): string {
    const alumno = this.alumnos.find(a => a.idAlumno === idAlumno);
    return alumno ? `${alumno.nombre} ${alumno.apellido}` : 'No encontrado';
  }

  obtenerNombreCurso(idCurso: number): string {
    const curso = this.cursos.find(c => c.idCurso === idCurso);
    return curso ? curso.nombreCurso : 'No encontrado';
  }

  filtrarAsistencias() {
    if (!this.filtro) {
      return this.asistencias;
    }

    const texto = this.filtro.toLowerCase();

    return this.asistencias.filter(a =>
      this.obtenerNombreAlumno(a.idAlumno).toLowerCase().includes(texto) ||
      this.obtenerNombreCurso(a.idCurso).toLowerCase().includes(texto) ||
      a.fecha?.includes(texto) ||
      a.observacion?.toLowerCase().includes(texto)
    );
  }
}