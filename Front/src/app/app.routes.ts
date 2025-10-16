import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import {NoAuthGuard} from './core/guards/no-auth.guard'

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    canActivate: [NoAuthGuard],
    loadChildren: () => import('./modulos/autenticacion/autenticacion.module').then(m => m.AutenticacionModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./modulos/dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard]
  },
  
  {
    path: 'administracion',
    loadChildren: () => import('./modulos/administracion/administracion.module').then(m => m.AdministracionModule),
    canActivate: [AuthGuard],
    data: {
      roles: ['RECTOR', 'TECNICO']
    }
  },
  {
    path: 'estudiantes',
    loadChildren: () => import('./modulos/estudiantes/estudiantes.module').then(m => m.EstudiantesModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'asistencias',
    loadChildren: () => import('./modulos/asistencias/asistencias.module').then(m => m.AsistenciasModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'asignaciones',
    loadChildren: () => import('./modulos/asignaciones/asignaciones.module').then(m => m.AsignacionesModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'notas',
    loadChildren: () => import('./modulos/notas/notas.module').then(m => m.NotasModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'perfil',
    loadChildren: () => import('./modulos/perfil/perfil.module').then(m => m.PerfilModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'plan-estudios',
    loadChildren: () => import('./modulos/plan-estudios/plan-estudios.module').then(m => m.PlanEstudiosModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'reportes',
    loadChildren: () => import('./modulos/reportes/reportes.module').then(m => m.ReportesModule),
    canActivate: [AuthGuard]
  },
  { path: '**', redirectTo: 'login' }
];