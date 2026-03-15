import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../core/services/curso';
import { NotaService } from '../../core/services/nota';
import { PagoService } from '../../core/services/pago';
import { AsistenciaService } from '../../core/services/asistencia';

@Component({
  selector: 'app-dashboard-alumno',
  imports: [CommonModule],
  templateUrl: './dashboard-alumno.html',
  styleUrl: './dashboard-alumno.css'
})
export class DashboardAlumnoComponent implements OnInit {
  private cursoService = inject(CursoService);
  private notaService = inject(NotaService);
  private pagoService = inject(PagoService);
  private asistenciaService = inject(AsistenciaService);
  private cdr = inject(ChangeDetectorRef);

  totalCursos = 0;
  totalNotas = 0;
  totalPagos = 0;
  totalAsistencias = 0;

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.cursoService.listar().subscribe({
      next: (data) => {
        this.totalCursos = data.length;
        this.cdr.detectChanges();
      }
    });

    this.notaService.listar().subscribe({
      next: (data) => {
        this.totalNotas = data.length;
        this.cdr.detectChanges();
      }
    });

    this.pagoService.listar().subscribe({
      next: (data) => {
        this.totalPagos = data.length;
        this.cdr.detectChanges();
      }
    });

    this.asistenciaService.listar().subscribe({
      next: (data) => {
        this.totalAsistencias = data.length;
        this.cdr.detectChanges();
      }
    });
  }
}