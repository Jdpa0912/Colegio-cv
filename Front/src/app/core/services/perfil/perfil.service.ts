import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PerfilService {
  private apiUrl = `${environment.apiUrl}/perfiles`;

  constructor(private http: HttpClient) {}

  obtener(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  actualizar(usuario_id: number, data: any) {
    return this.http.put(`${this.apiUrl}/${usuario_id}`, data);
  }

  crear(data: any) {
    return this.http.post(`${this.apiUrl}`, data);
  }

}
