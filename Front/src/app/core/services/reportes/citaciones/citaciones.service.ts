import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CitacionesService {
  private apiUrl = `${environment.apiUrl}/citaciones`;

  constructor(private http: HttpClient) {}

  crear(cita: any) {
    return this.http.post(this.apiUrl, cita);
  }

  listarPorEstudiante(estudiante_id: number) {
    return this.http.get(`${this.apiUrl}/estudiante/${estudiante_id}`);
  }

  listarPorPsico(psico_id: number) {
    return this.http.get(`${this.apiUrl}/psico/${psico_id}`);
  }

  actualizarEstado(id: number, estado: string) {
    return this.http.put(`${this.apiUrl}/${id}`, { estado });
  }
}

