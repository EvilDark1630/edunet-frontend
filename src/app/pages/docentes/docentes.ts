import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Docente, DocenteService } from '../../core/services/docente';

@Component({
  selector: 'app-docentes',
  imports: [CommonModule, FormsModule],
  templateUrl: './docentes.html',
  styleUrl: './docentes.css',
})
export class DocentesComponent implements OnInit {
  private docenteService = inject(DocenteService);
  private cdr = inject(ChangeDetectorRef);

  docentes: Docente[] = [];

  docente: Docente = {
    nombre: '',
    apellido: '',
    dni: '',
    correo: '',
    telefono: '',
    especialidad: '',
    estado: true,
  };

  editando = false;
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarDocentes();
  }

  listarDocentes(): void {
    this.docenteService.listar().subscribe({
      next: (data) => {
        this.docentes = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al listar docentes', err);
      },
    });
  }

  guardarDocente(): void {
  if (this.editando && this.docente.idDocente) {
    this.docenteService.actualizar(this.docente.idDocente, this.docente).subscribe({
      next: () => {
        this.listarDocentes();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al actualizar docente', err)
    });
  } else {
    this.docenteService.guardar(this.docente).subscribe({
      next: () => {
        this.listarDocentes();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al guardar docente', err)
    });
  }
}

  editarDocente(docente: Docente): void {
  this.docente = { ...docente };
  this.editando = true;
  this.mostrarFormulario = true;
}

  eliminarDocente(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este docente?')) {
      this.docenteService.eliminar(id).subscribe({
        next: () => this.listarDocentes(),
        error: (err: unknown) => console.error('Error al eliminar docente', err),
      });
    }
  }

  resetFormulario(): void {
  this.docente = {
    nombre: '',
    apellido: '',
    dni: '',
    correo: '',
    telefono: '',
    especialidad: '',
    estado: true
  };
  this.editando = false;
  this.mostrarFormulario = false;
}
}
