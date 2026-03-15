import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Usuario, UsuarioService, Rol } from '../../core/services/usuario';

@Component({
  selector: 'app-usuarios',
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrl: './usuarios.css'
})
export class UsuariosComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private cdr = inject(ChangeDetectorRef);

  usuarios: Usuario[] = [];
  filtro = '';
  editando = false;
  mostrarFormulario = false;

  roles: Rol[] = ['ADMIN', 'DOCENTE', 'ALUMNO', 'ADMINISTRATIVO'];

  usuario: Usuario = {
    username: '',
    password: '',
    correo: '',
    rol: 'ALUMNO',
    idRelacionado: null,
    estado: true,
    ultimaConexion: null
  };

  ngOnInit(): void {
    this.listarUsuarios();
  }

  listarUsuarios(): void {
    this.usuarioService.listar().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.cdr.detectChanges();
      },
      error: (err: unknown) => {
        console.error('Error al listar usuarios', err);
      }
    });
  }

  guardarUsuario(): void {
    if (this.editando && this.usuario.idUsuario) {
      this.usuarioService.actualizar(this.usuario.idUsuario, this.usuario).subscribe({
        next: () => {
          this.listarUsuarios();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al actualizar usuario', err)
      });
    } else {
      this.usuarioService.guardar(this.usuario).subscribe({
        next: () => {
          this.listarUsuarios();
          this.resetFormulario();
        },
        error: (err: unknown) => console.error('Error al guardar usuario', err)
      });
    }
  }

  editarUsuario(usuario: Usuario): void {
    this.usuario = { ...usuario, password: '' };
    this.editando = true;
    this.mostrarFormulario = true;
  }

  eliminarUsuario(id: number | undefined): void {
    if (!id) return;

    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.usuarioService.eliminar(id).subscribe({
        next: () => this.listarUsuarios(),
        error: (err: unknown) => console.error('Error al eliminar usuario', err)
      });
    }
  }

  resetFormulario(): void {
    this.usuario = {
      username: '',
      password: '',
      correo: '',
      rol: 'ALUMNO',
      idRelacionado: null,
      estado: true,
      ultimaConexion: null
    };
    this.editando = false;
    this.mostrarFormulario = false;
  }

  filtrarUsuarios() {
    if (!this.filtro) {
      return this.usuarios;
    }

    const texto = this.filtro.toLowerCase();

    return this.usuarios.filter(u =>
      u.username?.toLowerCase().includes(texto) ||
      u.correo?.toLowerCase().includes(texto) ||
      u.rol?.toLowerCase().includes(texto)
    );
  }
}