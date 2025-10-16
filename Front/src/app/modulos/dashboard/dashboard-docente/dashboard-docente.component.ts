import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth/auth.service';
import { environment } from '../../../../environments/environment';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { GestionComponent } from '../../notas/gestion/gestion.component';
import { ObservacionEstudianteComponent } from '../../estudiantes/observacion-estudiante/observacion-estudiante.component';
import { PlanAnualComponent } from '../../plan-estudios/plan-anual/plan-anual.component';

@Component({
  selector: 'app-dashboard-docente',
  standalone: true,
  imports: [CommonModule, 
    MatCardModule, 
    MatIconModule, 
    GestionComponent, 
    ObservacionEstudianteComponent,
    PlanAnualComponent
],
  templateUrl: './dashboard-docente.component.html',
  styleUrls: ['./dashboard-docente.component.scss']
})
export class DashboardDocenteComponent implements OnInit {
  cursosAsignados: any[] = [];
  vistaActual: 'notas' | 'observaciones' | 'plan' | null = null;

  constructor(private router: Router, private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      this.http.get<any[]>(`${environment.apiUrl}/asignaciones/${userId}`).subscribe(
        data => this.cursosAsignados = data,
        err => console.error('Error al cargar asignaciones:', err)
      );
    }
  }

  mostrarVista(vista: 'notas' | 'observaciones' | 'plan') {
  this.vistaActual = this.vistaActual === vista ? null : vista;
}
}
