import { Component, OnInit } from '@angular/core';
import { AsignacionesService } from '../../../core/services/asignaciones/asignaciones.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { AsignarCursosComponent } from '../asignar-cursos/asignar-cursos.component';
import { AsignarDocentesComponent } from '../asignar-docentes/asignar-docentes.component';

@Component({
  selector: 'app-asignar',
  standalone: true,
  imports: [FormsModule, CommonModule, MatCardModule,
    MatIconModule,     AsignarCursosComponent,
    AsignarDocentesComponent,],
  templateUrl: './asignar.component.html',
  styleUrls: ['./asignar.component.scss'],
})
export class AsignarComponent implements OnInit {
  vistaActual: 'asignacion-cursos' | 'asignacion-docente' | null = null;

    ngOnInit(): void {
}

  mostrarVista(vista: 'asignacion-cursos' | 'asignacion-docente') {
    this.vistaActual = this.vistaActual === vista ? null : vista;
  }

}

