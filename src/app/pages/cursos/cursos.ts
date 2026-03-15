import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Curso, CursoService } from '../../core/services/curso';
import { Docente, DocenteService } from '../../core/services/docente';

@Component({
  selector: 'app-cursos',
  imports: [CommonModule, FormsModule],
  templateUrl: './cursos.html',
  styleUrl: './cursos.css',
})
export class CursosComponent implements OnInit {
  private cursoService = inject(CursoService);
  private docenteService = inject(DocenteService);
  private cdr = inject(ChangeDetectorRef);

  docentes: Docente[] = [];
  cursos: Curso[] = [];

  curso: Curso = {
    nombreCurso: '',
    descripcion: '',
    aula: '',
    periodo: '',
    idDocente: undefined,
    estado: true,
  };

  editando = false;
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarCursos();
    this.cargarDocentes();
  }

  listarCursos(): void {
    this.cursoService.listar().subscribe({
      next: (data) => {
        this.cursos = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error('Error al listar cursos', err),
    });
  }

  guardarCurso(): void {
    if (this.editando && this.curso.idCurso) {
      this.cursoService.actualizar(this.curso.idCurso, this.curso).subscribe({
        next: () => {
          this.listarCursos();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar curso', err),
      });
    } else {
      this.cursoService.guardar(this.curso).subscribe({
        next: () => {
          this.listarCursos();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar curso', err),
      });
    }
  }

  editarCurso(curso: Curso): void {
    this.curso = { ...curso };
    this.editando = true;
    this.mostrarFormulario = true;
  }
  eliminarCurso(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este curso?')) {
      this.cursoService.eliminar(id).subscribe({
        next: () => this.listarCursos(),
        error: (err: unknown) => console.error('Error al eliminar curso', err),
      });
    }
  }

  cargarDocentes(): void {
    this.docenteService.listar().subscribe({
      next: (data) => (this.docentes = data),
      error: (err: unknown) => console.error('Error cargando docentes', err),
    });
  }

  obtenerNombreDocente(idDocente?: number): string {
    const docente = this.docentes.find((d) => d.idDocente === idDocente);
    return docente ? `${docente.nombre} ${docente.apellido}` : 'Sin asignar';
  }

  resetFormulario(): void {
    this.curso = {
      nombreCurso: '',
      descripcion: '',
      aula: '',
      periodo: '',
      idDocente: undefined,
      estado: true,
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }
}
