import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ObservacionesComponent } from './observaciones/observaciones.component';

const routes: Routes = [
  {
    path: 'observaciones',
    component: ObservacionesComponent,
  },
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ReportesRoutingModule { }
