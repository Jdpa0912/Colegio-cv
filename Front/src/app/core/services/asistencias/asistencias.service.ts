import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AsistenciasService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  obtenerEstudiantesPorCurso(curso_id: number,): Observable<any[]> {
  return this.http.get<any[]>(
    `${this.apiUrl}/usuarios/estudiantes?curso_id=${curso_id}`
  );
}

  registrarAsistencias(data: any): Observable<any> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.apiUrl}/asistencias/estudiante`, data, { headers });
  }

  obtenerAsistenciasPorFecha(fecha: string, curso_id: number, materia_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/asistencias?fecha=${fecha}&curso_id=${curso_id}&materia_id=${materia_id}`);
  }

  obtenerAsistenciasPorFiltros(fecha: string, grado: string, curso: string): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/asistencias/filtros?fecha=${fecha}&grado=${grado}&curso=${curso}`);
  }

  obtenerGrados(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/grados`);
  }

  obtenerCursosPorGrado(grado_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/cursos?grado_id=${grado_id}`);
  }

}
