import { ChangeDetectorRef, Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';

import { AlumnoService } from '../../core/services/alumno';
import { DocenteService } from '../../core/services/docente';
import { CursoService, Curso } from '../../core/services/curso';
import { MatriculaService, Matricula } from '../../core/services/matricula';
import { PagoService, Pago } from '../../core/services/pago';
import { NotaService, Nota } from '../../core/services/nota';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class DashboardComponent implements OnInit {
  private alumnoService = inject(AlumnoService);
  private docenteService = inject(DocenteService);
  private cursoService = inject(CursoService);
  private matriculaService = inject(MatriculaService);
  private pagoService = inject(PagoService);
  private notaService = inject(NotaService);
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);

  totalAlumnos = 0;
  totalDocentes = 0;
  totalCursos = 0;
  totalMatriculas = 0;
  totalPagos = 0;
  totalNotas = 0;

  private alumnosPorCursoChart?: Chart;
  private pagosPorMesChart?: Chart;
  private notasPromedioChart?: Chart;

  ngOnInit(): void {
    this.cargarDashboard();
  }

  cargarDashboard(): void {
    forkJoin({
      alumnos: this.alumnoService.listar(),
      docentes: this.docenteService.listar(),
      cursos: this.cursoService.listar(),
      matriculas: this.matriculaService.listar(),
      pagos: this.pagoService.listar(),
      notas: this.notaService.listar(),
    }).subscribe({
      next: ({ alumnos, docentes, cursos, matriculas, pagos, notas }) => {
        this.totalAlumnos = alumnos.length;
        this.totalDocentes = docentes.length;
        this.totalCursos = cursos.length;
        this.totalMatriculas = matriculas.length;
        this.totalPagos = pagos.length;
        this.totalNotas = notas.length;

        this.cdr.detectChanges();

        if (isPlatformBrowser(this.platformId)) {
          this.crearGraficoAlumnosPorCurso(cursos, matriculas);
          this.crearGraficoPagosPorMes(pagos);
          this.crearGraficoNotasPromedio(cursos, notas);
        }
      },
      error: (err: unknown) => {
        console.error('Error al cargar el dashboard', err);
      },
    });
  }

  private crearGraficoAlumnosPorCurso(cursos: Curso[], matriculas: Matricula[]): void {
    const labels = cursos.map((c) => c.nombreCurso);
    const data = cursos.map(
      (curso) => matriculas.filter((m) => m.idCurso === curso.idCurso).length
    );

    this.alumnosPorCursoChart?.destroy();

    this.alumnosPorCursoChart = new Chart('alumnosPorCursoChart', {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Alumnos matriculados',
            data,
            borderRadius: 10,
            backgroundColor: [
              '#10b981',
              '#2563eb',
              '#7c3aed',
              '#ea580c',
              '#db2777',
              '#0f766e',
              '#f59e0b',
              '#1d4ed8'
            ],
            borderSkipped: false,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#334155',
              font: {
                weight: 600,
              },
            },
          },
          title: {
            display: true,
            text: 'Alumnos por curso',
            color: '#0f172a',
            font: {
              size: 16,
              weight: 700,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: '#475569',
            },
            grid: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: '#475569',
              precision: 0,
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.18)',
            },
          },
        },
      },
    });
  }

  private crearGraficoPagosPorMes(pagos: Pago[]): void {
    const meses = [
      'Ene',
      'Feb',
      'Mar',
      'Abr',
      'May',
      'Jun',
      'Jul',
      'Ago',
      'Sep',
      'Oct',
      'Nov',
      'Dic',
    ];

    const totalesPorMes = new Array(12).fill(0);

    pagos.forEach((pago) => {
      if (pago.fechaPago) {
        const fecha = new Date(pago.fechaPago);
        const mes = fecha.getMonth();
        totalesPorMes[mes] += Number(pago.monto);
      }
    });

    this.pagosPorMesChart?.destroy();

    this.pagosPorMesChart = new Chart('pagosPorMesChart', {
      type: 'line',
      data: {
        labels: meses,
        datasets: [
          {
            label: 'Pagos por mes',
            data: totalesPorMes,
            fill: true,
            tension: 0.35,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.10)',
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2,
            pointRadius: 5,
            pointHoverRadius: 7,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
          legend: {
            display: true,
            labels: {
              color: '#334155',
              font: {
                weight: 600,
              },
            },
          },
          title: {
            display: true,
            text: 'Pagos por mes',
            color: '#0f172a',
            font: {
              size: 16,
              weight: 700,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: '#475569',
            },
            grid: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: '#475569',
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.18)',
            },
          },
        },
      },
    });
  }

  private crearGraficoNotasPromedio(cursos: Curso[], notas: Nota[]): void {
    const labels = cursos.map((c) => c.nombreCurso);

    const promedios = cursos.map((curso) => {
      const notasCurso = notas.filter((n) => n.idCurso === curso.idCurso);

      if (notasCurso.length === 0) return 0;

      const suma = notasCurso.reduce((acc, n) => acc + Number(n.nota), 0);
      return Number((suma / notasCurso.length).toFixed(2));
    });

    this.notasPromedioChart?.destroy();

    this.notasPromedioChart = new Chart('notasPromedioChart', {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            label: 'Promedio de notas',
            data: promedios,
            backgroundColor: [
              '#10b981',
              '#2563eb',
              '#7c3aed',
              '#ea580c',
              '#db2777',
              '#0f766e',
              '#f59e0b',
              '#1d4ed8'
            ],
            borderWidth: 3,
            borderColor: '#ffffff',
            hoverOffset: 8,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#334155',
              font: {
                weight: 600,
              },
              padding: 14,
            },
          },
          title: {
            display: true,
            text: 'Notas promedio por curso',
            color: '#0f172a',
            font: {
              size: 16,
              weight: 700,
            },
          },
        },
      },
    });
  }
}