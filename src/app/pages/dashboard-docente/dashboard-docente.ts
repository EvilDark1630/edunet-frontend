import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CursoService } from '../../core/services/curso';
import { NotaService } from '../../core/services/nota';
import { AsistenciaService } from '../../core/services/asistencia';

@Component({
  selector: 'app-dashboard-docente',
  imports: [CommonModule],
  templateUrl: './dashboard-docente.html',
  styleUrl: './dashboard-docente.css'
})
export class DashboardDocenteComponent implements OnInit {
  private cursoService = inject(CursoService);
  private notaService = inject(NotaService);
  private asistenciaService = inject(AsistenciaService);
  private cdr = inject(ChangeDetectorRef);

  totalCursos = 0;
  totalNotas = 0;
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

    this.asistenciaService.listar().subscribe({
      next: (data) => {
        this.totalAsistencias = data.length;
        this.cdr.detectChanges();
      }
    });
  }
}