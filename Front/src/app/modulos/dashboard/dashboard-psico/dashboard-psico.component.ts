import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../../core/services/auth/auth.service';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-dashboard-psico',
  templateUrl: './dashboard-psico.component.html',
  styleUrls: ['./dashboard-psico.component.scss']
})
export class DashboardPsicoComponent implements OnInit {
  observacionesRealizadas = 0;
  usuario_id = '';

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.usuario_id = user?.id || '';

    if (this.usuario_id) {
      this.http.get<any[]>(`${environment.apiUrl}/observaciones/${this.usuario_id}`)
        .subscribe(obs => {
          // Filtrar solo observaciones hechas por este psico
          this.observacionesRealizadas = obs.length;
        });
    }
  }
}
