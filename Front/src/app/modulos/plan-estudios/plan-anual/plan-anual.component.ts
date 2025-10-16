import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-plan-anual',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './plan-anual.component.html',
  styleUrls: ['./plan-anual.component.scss']
})
export class PlanAnualComponent implements OnInit {
  cursosAsignados: any[] = [];
  planes: { [key: string]: string } = {};
  mensaje: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('user_id');
    if (userId) {
      this.http.get<any[]>(`${environment.apiUrl}/asignaciones/${userId}`).subscribe(
        data => {
          this.cursosAsignados = data;
          for (const curso of data) {
            this.planes[curso.id] = '';
          }
        },
        err => console.error('Error al cargar asignaciones:', err)
      );
    }
  }

  guardarPlan(cursoId: number): void {
    const contenido = this.planes[cursoId];
    const userId = localStorage.getItem('user_id');
    if (!contenido || !userId) return;

    const payload = {
      usuario_id: parseInt(userId),
      curso_id: cursoId,
      contenido: contenido
    };

    this.http.post(`${environment.apiUrl}/plan-estudios`, payload).subscribe({
      next: () => {
        this.mensaje = '✅ Planeación guardada correctamente';
        setTimeout(() => (this.mensaje = ''), 3000);
      },
      error: () => {
        this.mensaje = '❌ Error al guardar la planeación';
      }
    });
  }
}