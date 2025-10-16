import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotasService {
  private apiUrl = `${environment.apiUrl}/notas`;

  constructor(private http: HttpClient) { }

  listarPorEstudiante(usuario_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/notas/estudiante/${usuario_id}`);
  }

  listarPorAsignacion(docente_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/asignaciones/${docente_id}`);
  }

  crear(nota: any) {
    return this.http.post(this.apiUrl, nota);
  }

  actualizar(id: number, nota: any) {
    return this.http.put(`${this.apiUrl}/${id}`, nota);
  }
}
