import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardCoordinadorComponent } from './dashboard-coordinador/dashboard-coordinador.component';
import { DashboardRectorComponent } from './dashboard-rector/dashboard-rector.component';
import { DashboardDocenteComponent } from './dashboard-docente/dashboard-docente.component';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { DashboardEstudianteComponent } from './dashboard-estudiante/dashboard-estudiante.component';
import { DashboardTecnicoComponent } from './dashboard-tecnico/dashboard-tecnico.component';
import { DashboardPsicoComponent} from './dashboard-psico/dashboard-psico.component';
import { AuthGuard } from '../../core/guards/auth.guard';

const routes: Routes = [
  {
    path: 'coordinador',
    component: DashboardCoordinadorComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'rector',
    component: DashboardRectorComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'docente',
    component: DashboardDocenteComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'estudiante',
    component: DashboardEstudianteComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'admin',
    component: DashboardAdminComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'tecnico',
    component: DashboardTecnicoComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'psico',
    component: DashboardPsicoComponent,
    canActivate: [AuthGuard]
  },
  {
    path: '',
    redirectTo: 'coordinador',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule {}
