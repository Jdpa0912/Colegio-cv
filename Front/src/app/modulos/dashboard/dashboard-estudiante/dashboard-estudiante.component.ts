import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { InformesComponent } from '../../estudiantes/informes/informes.component';
import { NotificacionesComponent } from '../../estudiantes/notificaciones/notificaciones.component';

@Component({
  selector: 'app-dashboard-estudiante',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    RouterModule,
    InformesComponent, 
    NotificacionesComponent
  ],
  templateUrl: './dashboard-estudiante.component.html',
  styleUrls: ['./dashboard-estudiante.component.scss']
})
export class DashboardEstudianteComponent implements OnInit {
  nombreEstudiante: string = '';
  vistaActual: 'informes' | 'notificaciones' | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getUser().subscribe((usuario) => {
      this.nombreEstudiante = usuario?.nombre || 'estudiante';
    });
  }

  mostrarVista(vista: 'informes' | 'notificaciones') {
    this.vistaActual = this.vistaActual === vista ? null : vista;
  }
}
