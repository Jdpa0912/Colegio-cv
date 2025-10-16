import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ObservacionesService {
  private api = environment.apiUrl;

  constructor(private http: HttpClient) {}

  listar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/observaciones`);
  }

  listarPorUsuario(usuario_id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/observaciones/${usuario_id}`);
  }

  crearObservacion(data: any): Observable<any> {
    return this.http.post(`${this.api}/observaciones`, data);
  }

  listarEstudiantes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api}/usuarios`, { params: { rol: 'ESTUDIANTE' } });
  }

  obtener(id: number): Observable<any> {
    return this.http.get(`${this.api}/observaciones/${id}`);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete(`${this.api}/observaciones/${id}`);
  }
}
