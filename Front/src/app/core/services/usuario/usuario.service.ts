import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private apiUrl = `${environment.apiUrl}`;

  constructor(private http: HttpClient) {}

  // 🔹 Obtener perfil autenticado
  getPerfil(): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios/me`);
  }

  // 🔹 Obtener usuarios por rol (ej: 'docente', 'estudiante')
  obtenerPorRol(rol: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuarios?rol=${rol}`);
  }

  // 🔹 Obtener todos los docentes (forma específica opcional, pero usa obtenerPorRol preferentemente)
  obtenerTodosLosDocentes(): Observable<any[]> {
    return this.obtenerPorRol('docente');
  }

  // 🔹 Obtener estudiantes por curso y año
  obtenerEstudiantesPorCurso(cursoId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/usuarios/estudiantes?curso_id=${cursoId}`
    );
  }

  // 🔹 Obtener docentes por materia
  obtenerDocentesConMaterias(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/usuarios/docentes/materias`);
}

obtenerDocentesPorMateria(materia: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/usuarios/docentes/por-materia/${materia}`);
  }

  // 🔹 Asignar materia a un docente
  asignarMateriaADocente(data: { usuario_id: number; materia_id: number }): Observable<any> {
    return this.http.post(`${this.apiUrl}/usuarios/docentes/asignar-materia`, data);
  }
}
