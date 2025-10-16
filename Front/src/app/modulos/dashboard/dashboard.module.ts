import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardAdminComponent } from './dashboard-admin/dashboard-admin.component';
import { DashboardCoordinadorComponent } from './dashboard-coordinador/dashboard-coordinador.component';
import { DashboardDocenteComponent } from './dashboard-docente/dashboard-docente.component';
import { DashboardRectorComponent } from './dashboard-rector/dashboard-rector.component';
import { DashboardTecnicoComponent } from './dashboard-tecnico/dashboard-tecnico.component';
import { DashboardEstudianteComponent } from './dashboard-estudiante/dashboard-estudiante.component';
import { DashboardPsicoComponent } from './dashboard-psico/dashboard-psico.component';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';


@NgModule({
  imports: [
    CommonModule,
    DashboardRoutingModule,
    DashboardAdminComponent,
    DashboardCoordinadorComponent,
    DashboardDocenteComponent,
    DashboardRectorComponent,
    DashboardTecnicoComponent,
    DashboardEstudianteComponent,
    DashboardPsicoComponent,
    MatCardModule,
    MatIconModule,
    RouterModule
  ]
})
export class DashboardModule {}
