import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class HistorialService {
  private apiUrl = `${environment.apiUrl}/historial`;

  constructor(private http: HttpClient) {}

  listar() {
    return this.http.get(this.apiUrl);
  }
}
