import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  PersonalAdministrativo,
  PersonalAdministrativoService
} from '../../core/services/personal-administrativo';

@Component({
  selector: 'app-personal-administrativo',
  imports: [CommonModule, FormsModule],
  templateUrl: './personal-administrativo.html',
  styleUrl: './personal-administrativo.css'
})
export class PersonalAdministrativoComponent implements OnInit {
  private personalAdministrativoService = inject(PersonalAdministrativoService);
  private cdr = inject(ChangeDetectorRef);

  personalList: PersonalAdministrativo[] = [];
  filtro = '';
  editando = false;
  mostrarFormulario = false;

  personal: PersonalAdministrativo = {
    nombre: '',
    apellido: '',
    dni: '',
    correo: '',
    telefono: '',
    cargo: '',
    estado: true
  };

  ngOnInit(): void {
    this.listarPersonal();
  }

  listarPersonal(): void {
    this.personalAdministrativoService.listar().subscribe({
      next: (data) => {
        this.personalList = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al listar personal administrativo', err);
      }
    });
  }

  guardarPersonal(): void {
    if (this.editando && this.personal.idPersonalAdmin) {
      this.personalAdministrativoService.actualizar(this.personal.idPersonalAdmin, this.personal).subscribe({
        next: () => {
          this.listarPersonal();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar personal', err)
      });
    } else {
      this.personalAdministrativoService.guardar(this.personal).subscribe({
        next: () => {
          this.listarPersonal();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar personal', err)
      });
    }
  }

  editarPersonal(personal: PersonalAdministrativo): void {
    this.personal = { ...personal };
    this.editando = true;
    this.mostrarFormulario = true;
  }

  eliminarPersonal(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este registro?')) {
      this.personalAdministrativoService.eliminar(id).subscribe({
        next: () => this.listarPersonal(),
        error: (err: unknown) => console.error('Error al eliminar personal', err)
      });
    }
  }

  resetFormulario(): void {
    this.personal = {
      nombre: '',
      apellido: '',
      dni: '',
      correo: '',
      telefono: '',
      cargo: '',
      estado: true
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }

  filtrarPersonal() {
    if (!this.filtro) {
      return this.personalList;
    }

    const texto = this.filtro.toLowerCase();

    return this.personalList.filter(p =>
      p.nombre?.toLowerCase().includes(texto) ||
      p.apellido?.toLowerCase().includes(texto) ||
      p.dni?.includes(texto) ||
      p.correo?.toLowerCase().includes(texto) ||
      p.cargo?.toLowerCase().includes(texto)
    );
  }
}