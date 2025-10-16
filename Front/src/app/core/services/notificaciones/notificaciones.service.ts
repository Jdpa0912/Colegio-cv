import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  private apiUrl = `${environment.apiUrl}/notificaciones`;

  constructor(private http: HttpClient) { }

  obtener(usuario_id: number) {
    return this.http.get(`${this.apiUrl}/${usuario_id}`);
  }

  crear(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  marcarLeido(id: number) {
    return this.http.put(`${this.apiUrl}/${id}`, {});
  }

  actualizarLeido(id: number, estado: boolean) {
    return this.http.put(`${this.apiUrl}/${id}`, { leido: estado });
  }

  eliminar(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
