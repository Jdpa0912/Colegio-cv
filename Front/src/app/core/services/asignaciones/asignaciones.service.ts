import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';


@Injectable({ providedIn: 'root' })
export class AsignacionesService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  obtenerGrados(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/grados`);
  }

  obtenerCursosPorGrado(grado_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/cursos?grado_id=${grado_id}`);
  }

  obtenerMateriasPorCurso(curso_id: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/materias/por-curso/${curso_id}`);
}





  crearAsignacion(asignacion: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/asignaciones`, asignacion);
  }

  obtenerAsignaciones(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/asignaciones`);
  }

  obtenerAsignacionesPorCurso(cursoId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/asignaciones?curso_id=${cursoId}`);
  }

  eliminarAsignacion(id: number): Observable<any> {
   return this.http.delete(`${this.apiUrl}/asignaciones/${id}`);
  }


  actualizarAsignacion(id: number, asignacion: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/asignaciones/${id}`, asignacion);

  }

  // 🔽 Nuevos métodos agregados:

  obtenerTodosLosDocentes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuarios/docentes`);
  }

  obtenerTodasLasMaterias(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/materias`);
  }

  crearAsignacionMateria(asignacion: any): Observable<any> {
  const token = localStorage.getItem('token');
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.post(`${this.apiUrl}/usuarios/docentes/asignar-materia`, asignacion, { headers });
}


}



