import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PlaneacionesService {
  private apiUrl = `${environment.apiUrl}/planeacion`;

  constructor(private http: HttpClient) {}

  subir(data: FormData) {
    return this.http.post(this.apiUrl, data);
  }

  listarPorUsuario(id: number) {
    return this.http.get(`${this.apiUrl}/usuario/${id}`);
  }

  listarTodas() {
    return this.http.get(this.apiUrl);
  }
}
