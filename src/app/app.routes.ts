import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role';
import { loginRedirectGuard } from './core/guards/login-redirect';

import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { AlumnosComponent } from './pages/alumnos/alumnos';
import { DocentesComponent } from './pages/docentes/docentes';
import { CursosComponent } from './pages/cursos/cursos';
import { MatriculasComponent } from './pages/matriculas/matriculas';
import { PagosComponent } from './pages/pagos/pagos';
import { NotasComponent } from './pages/notas/notas';
import { PersonalAdministrativoComponent } from './pages/personal-administrativo/personal-administrativo';
import { AsistenciasComponent } from './pages/asistencias/asistencias';
import { UsuariosComponent } from './pages/usuarios/usuarios';
import { DashboardAdminComponent } from './pages/dashboard-admin/dashboard-admin';
import { DashboardDocenteComponent } from './pages/dashboard-docente/dashboard-docente';
import { DashboardAlumnoComponent } from './pages/dashboard-alumno/dashboard-alumno';


export const routes: Routes = [
  { path: 'login', component: LoginComponent, canActivate: [loginRedirectGuard] },

  { path: '', component: DashboardComponent, canActivate: [authGuard] },

  { path: 'alumnos', component: AlumnosComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'ADMINISTRATIVO'])] },
  { path: 'docentes', component: DocentesComponent, canActivate: [authGuard, roleGuard(['ADMIN'])] },
  { path: 'cursos', component: CursosComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'DOCENTE'])] },
  { path: 'matriculas', component: MatriculasComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'ADMINISTRATIVO'])] },
  { path: 'pagos', component: PagosComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'ADMINISTRATIVO'])] },
  { path: 'notas', component: NotasComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'DOCENTE'])] },
  { path: 'personal-administrativo', component: PersonalAdministrativoComponent, canActivate: [authGuard, roleGuard(['ADMIN'])] },
  { path: 'asistencias', component: AsistenciasComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'DOCENTE'])] },
  { path: 'usuarios', component: UsuariosComponent, canActivate: [authGuard, roleGuard(['ADMIN'])] },
  { path: '', component: DashboardAdminComponent, canActivate: [authGuard, roleGuard(['ADMIN', 'ADMINISTRATIVO'])] },
  { path: 'dashboard-docente', component: DashboardDocenteComponent, canActivate: [authGuard, roleGuard(['DOCENTE'])] },
  { path: 'dashboard-alumno', component: DashboardAlumnoComponent, canActivate: [authGuard, roleGuard(['ALUMNO'])] },

  { path: '**', redirectTo: 'login' }
];