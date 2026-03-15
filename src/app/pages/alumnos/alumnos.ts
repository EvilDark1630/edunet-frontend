import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Alumno, AlumnoService } from '../../core/services/alumno';

@Component({
  selector: 'app-alumnos',
  imports: [CommonModule, FormsModule],
  templateUrl: './alumnos.html',
  styleUrl: './alumnos.css',
})
export class AlumnosComponent implements OnInit {
  private alumnoService = inject(AlumnoService);
  private cdr = inject(ChangeDetectorRef);
  alumnos: Alumno[] = [];

  alumno: Alumno = {
    nombre: '',
    apellido: '',
    dni: '',
    fechaNacimiento: '',
    direccion: '',
    telefono: '',
    correo: '',
    estado: true,
  };

  editando = false;
  filtro = '';
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarAlumnos();
  }

  listarAlumnos(): void {
    this.alumnoService.listar().subscribe({
      next: (data) => {
        this.alumnos = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al listar alumnos', err);
      },
    });
  }

  guardarAlumno(): void {
    if (this.editando && this.alumno.idAlumno) {
      this.alumnoService.actualizar(this.alumno.idAlumno, this.alumno).subscribe({
        next: () => {
          this.listarAlumnos();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar alumno', err),
      });
    } else {
      this.alumnoService.guardar(this.alumno).subscribe({
        next: () => {
          this.listarAlumnos();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar alumno', err),
      });
    }
  }

  editarAlumno(alumno: Alumno): void {
    this.alumno = { ...alumno };
    this.editando = true;
    this.mostrarFormulario = true;
  }

  eliminarAlumno(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este alumno?')) {
      this.alumnoService.eliminar(id).subscribe({
        next: () => this.listarAlumnos(),
        error: (err) => console.error('Error al eliminar alumno', err),
      });
    }
  }

  filtrarAlumnos() {
    if (!this.filtro) {
      return this.alumnos;
    }

    const texto = this.filtro.toLowerCase();

    return this.alumnos.filter(
      (a) =>
        a.nombre?.toLowerCase().includes(texto) ||
        a.apellido?.toLowerCase().includes(texto) ||
        a.dni?.includes(texto) ||
        a.correo?.toLowerCase().includes(texto),
    );
  }

  resetFormulario(): void {
    this.alumno = {
      nombre: '',
      apellido: '',
      dni: '',
      fechaNacimiento: '',
      direccion: '',
      telefono: '',
      correo: '',
      estado: true,
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }
}
