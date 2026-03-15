import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Nota, NotaService } from '../../core/services/nota';
import { Alumno, AlumnoService } from '../../core/services/alumno';
import { Curso, CursoService } from '../../core/services/curso';

@Component({
  selector: 'app-notas',
  imports: [CommonModule, FormsModule],
  templateUrl: './notas.html',
  styleUrl: './notas.css',
})
export class NotasComponent implements OnInit {
  private notaService = inject(NotaService);
  private alumnoService = inject(AlumnoService);
  private cursoService = inject(CursoService);
  private cdr = inject(ChangeDetectorRef);

  alumnos: Alumno[] = [];
  cursos: Curso[] = [];
  notas: Nota[] = [];

  notaForm: Nota = {
    idAlumno: 0,
    idCurso: 0,
    tipoEvaluacion: '',
    nota: 0,
    fechaRegistro: '',
    observaciones: '',
  };

  editando = false;
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarNotas();
    this.cargarAlumnos();
    this.cargarCursos();
  }

  listarNotas(): void {
    this.notaService.listar().subscribe({
      next: (data) => {
        this.notas = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error('Error al listar notas', err),
    });
  }

  guardarNota(): void {
  if (this.editando && this.notaForm.idNota) {
    this.notaService.actualizar(this.notaForm.idNota, this.notaForm).subscribe({
      next: () => {
        this.listarNotas();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al actualizar nota', err)
    });
  } else {
    this.notaService.guardar(this.notaForm).subscribe({
      next: () => {
        this.listarNotas();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al guardar nota', err)
    });
  }
}

  editarNota(nota: Nota): void {
  this.notaForm = { ...nota };
  this.editando = true;
  this.mostrarFormulario = true;
}


  eliminarNota(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar esta nota?')) {
      this.notaService.eliminar(id).subscribe({
        next: () => this.listarNotas(),
        error: (err: unknown) => console.error('Error al eliminar nota', err),
      });
    }
  }

  cargarAlumnos(): void {
    this.alumnoService.listar().subscribe({
      next: (data) => (this.alumnos = data),
      error: (err: unknown) => console.error(err),
    });
  }

  cargarCursos(): void {
    this.cursoService.listar().subscribe({
      next: (data) => (this.cursos = data),
      error: (err: unknown) => console.error(err),
    });
  }

  obtenerNombreAlumno(idAlumno: number): string {
    const alumno = this.alumnos.find((a) => a.idAlumno === idAlumno);
    return alumno ? `${alumno.nombre} ${alumno.apellido}` : 'No encontrado';
  }

  obtenerNombreCurso(idCurso: number): string {
    const curso = this.cursos.find((c) => c.idCurso === idCurso);
    return curso ? curso.nombreCurso : 'No encontrado';
  }

  resetFormulario(): void {
  this.notaForm = {
    idAlumno: 0,
    idCurso: 0,
    tipoEvaluacion: '',
    nota: 0,
    fechaRegistro: '',
    observaciones: ''
  };
  this.editando = false;
  this.mostrarFormulario = false;
}
}
