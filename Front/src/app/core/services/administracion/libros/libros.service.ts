import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LibrosService {
  private api = `${environment.apiUrl}/administracion/libros`;

  constructor(private http: HttpClient) {}

  subirArchivo(archivo: File) {
    const form = new FormData();
    form.append('archivo', archivo);
    return this.http.post<{ doc_url: string }>(`${environment.apiUrl}/administracion/libros/upload`, form);
  }

  listar() {
    return this.http.get<any[]>(`${this.api}`);
  }
}
