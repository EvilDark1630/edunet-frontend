import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Matricula, MatriculaService } from '../../core/services/matricula';
import { Alumno, AlumnoService } from '../../core/services/alumno';
import { Curso, CursoService } from '../../core/services/curso';
@Component({
  selector: 'app-matriculas',
  imports: [CommonModule, FormsModule],
  templateUrl: './matriculas.html',
  styleUrl: './matriculas.css',
})
export class MatriculasComponent implements OnInit {
  private matriculaService = inject(MatriculaService);
  private alumnoService = inject(AlumnoService);
  private cursoService = inject(CursoService);
  private cdr = inject(ChangeDetectorRef);

  alumnos: Alumno[] = [];
  cursos: Curso[] = [];
  matriculas: Matricula[] = [];

  matricula: Matricula = {
    idAlumno: 0,
    idCurso: 0,
    fechaMatricula: '',
    estado: 'ACTIVA',
  };

  editando = false;
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarMatriculas();
    this.cargarAlumnos();
    this.cargarCursos();
  }

  listarMatriculas(): void {
    this.matriculaService.listar().subscribe({
      next: (data) => {
        this.matriculas = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error('Error al listar matrículas', err),
    });
  }

  guardarMatricula(): void {
    if (this.editando && this.matricula.idMatricula) {
      this.matriculaService.actualizar(this.matricula.idMatricula, this.matricula).subscribe({
        next: () => {
          this.listarMatriculas();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar matrícula', err),
      });
    } else {
      this.matriculaService.guardar(this.matricula).subscribe({
        next: () => {
          this.listarMatriculas();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar matrícula', err),
      });
    }
  }

  editarMatricula(matricula: Matricula): void {
    this.matricula = { ...matricula };
    this.editando = true;
    this.mostrarFormulario = true;
  }

  eliminarMatricula(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar esta matrícula?')) {
      this.matriculaService.eliminar(id).subscribe({
        next: () => this.listarMatriculas(),
        error: (err: unknown) => console.error('Error al eliminar matrícula', err),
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
    this.matricula = {
      idAlumno: 0,
      idCurso: 0,
      fechaMatricula: '',
      estado: 'ACTIVA',
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }
}
