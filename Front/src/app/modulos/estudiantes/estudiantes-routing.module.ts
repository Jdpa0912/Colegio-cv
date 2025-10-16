import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InformesComponent } from './informes/informes.component';

const routes: Routes = [
  { path: 'informes', component: InformesComponent },
  {
    path: 'perfil',
    loadComponent: () =>
      import('../perfil/perfil/perfil.component').then(m => m.PerfilComponent)
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EstudiantesRoutingModule {}
