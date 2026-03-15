import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Pago, PagoService } from '../../core/services/pago';
import { Alumno, AlumnoService } from '../../core/services/alumno';

@Component({
  selector: 'app-pagos',
  imports: [CommonModule, FormsModule],
  templateUrl: './pagos.html',
  styleUrl: './pagos.css',
})
export class PagosComponent implements OnInit {
  private pagoService = inject(PagoService);
  private alumnoService = inject(AlumnoService);
  private cdr = inject(ChangeDetectorRef);

  alumnos: Alumno[] = [];

  pagos: Pago[] = [];

  pago: Pago = {
    idAlumno: 0,
    monto: 0,
    fechaPago: '',
    metodoPago: '',
    concepto: '',
    descripcion: '',
    estado: 'PAGADO',
  };

  editando = false;
  mostrarFormulario = false;
  ngOnInit(): void {
    this.listarPagos();
    this.cargarAlumnos();
  }

  listarPagos(): void {
    this.pagoService.listar().subscribe({
      next: (data) => {
        this.pagos = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => console.error('Error al listar pagos', err),
    });
  }

  guardarPago(): void {
  if (this.editando && this.pago.idPago) {
    this.pagoService.actualizar(this.pago.idPago, this.pago).subscribe({
      next: () => {
        this.listarPagos();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al actualizar pago', err)
    });
  } else {
    this.pagoService.guardar(this.pago).subscribe({
      next: () => {
        this.listarPagos();
        this.resetFormulario();
      },
      error: (err: unknown) => console.error('Error al guardar pago', err)
    });
  }
}

  editarPago(pago: Pago): void {
    this.pago = { ...pago };
    this.editando = true;
  }

  eliminarPago(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este pago?')) {
      this.pagoService.eliminar(id).subscribe({
        next: () => this.listarPagos(),
        error: (err: unknown) => console.error('Error al eliminar pago', err),
      });
    }
  }

  cargarAlumnos(): void {
    this.alumnoService.listar().subscribe({
      next: (data) => (this.alumnos = data),
      error: (err: unknown) => console.error(err),
    });
  }
  obtenerNombreAlumno(idAlumno: number): string {
    const alumno = this.alumnos.find((a) => a.idAlumno === idAlumno);
    return alumno ? `${alumno.nombre} ${alumno.apellido}` : 'No encontrado';
  }

  resetFormulario(): void {
  this.pago = {
    idAlumno: 0,
    monto: 0,
    fechaPago: '',
    metodoPago: '',
    concepto: '',
    descripcion: '',
    estado: 'PAGADO'
  };
  this.editando = false;
  this.mostrarFormulario = false;
}
}
