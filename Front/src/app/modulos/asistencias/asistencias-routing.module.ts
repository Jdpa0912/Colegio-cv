import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistorialAsistenciaComponent } from './historial/historial-asistencia/historial-asistencia.component';

const routes: Routes = [
  { path: 'historial-asistencias', component: HistorialAsistenciaComponent },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AsistenciasRoutingModule { }
