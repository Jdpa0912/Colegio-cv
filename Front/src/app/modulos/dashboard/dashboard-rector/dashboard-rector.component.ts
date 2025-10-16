import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { RegistroComponent } from '../../asistencias/registro/registro.component';

import { ObservacionesComponent } from '../../reportes/observaciones/observaciones.component';
import { AuthService } from '../../../core/services/auth/auth.service';


@Component({
  selector: 'app-dashboard-rector',
  imports: [CommonModule,
    MatCardModule,
    MatIconModule,
    RegistroComponent,
    ObservacionesComponent],
  templateUrl: './dashboard-rector.component.html',
  styleUrls: ['./dashboard-rector.component.scss']
})
export class DashboardRectorComponent {
  nombreRector: string = ''
  vistaActual: 'observaciones' | 'asistencias' | null = null;


  constructor(private authService: AuthService) {}


  ngOnInit(): void {
    this.authService.getUser().subscribe((usuario) => {
      this.nombreRector = usuario?.nombre || 'rector';
    });
  }
  
   mostrarVista(vista: 'observaciones' | 'asistencias') {
    this.vistaActual = this.vistaActual === vista ? null : vista;
  }
}
