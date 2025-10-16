import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AsignacionesRoutingModule } from './asignaciones-routing.module';


// Componentes standalone, deben importarse, no declararse
import { AsignarComponent } from './asignar/asignar.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    AsignacionesRoutingModule,

    // Aquí importa los standalone components
    AsignarComponent
  ],
})
export class AsignacionesModule {}
