import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

type Libro = {
  id: number;
  titulo: string;
  descripcion?: string;
  doc_url: string;
  tipo: 'pdf' | 'xlsx';
  created_at: string;
};

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    MatCardModule, MatButtonModule, MatIconModule, MatProgressBarModule,
    MatInputModule, MatTableModule, MatSnackBarModule
  ],
  templateUrl: './libros.component.html',
  styleUrls: ['./libros.component.scss']
})
export class LibrosComponent implements OnInit {

  // Ajusta esta base a tu environment.apiUrl si lo tienes
  private base = 'http://localhost:5000/api';

  private http = inject(HttpClient);
  private snack = inject(MatSnackBar);

  archivo?: File;
  subiendo = false;
  guardando = false;

  // form mínimo viable
  titulo = '';
  descripcion = '';
  docUrl = '';     // viene del upload
  tipo: 'pdf' | 'xlsx' | '' = '';

  displayedColumns = ['id','titulo','tipo','archivo','fecha'];
  data: Libro[] = [];

  ngOnInit(): void {
    this.listar();
  }

  onSelect(ev: Event) {
    const input = ev.target as HTMLInputElement;
    const f = input.files?.[0];
    if (!f) return;

    const name = f.name.toLowerCase();
    const ok = name.endsWith('.pdf') || name.endsWith('.xlsx');
    const bloqueado = /\.(xlsm|xltm|xlsb|xla|xlam|xlw|xlm|xls)$/.test(name);

    if (!ok || bloqueado) {
      this.snack.open('Solo PDF o Excel (.xlsx) sin macros.', 'Cerrar', { duration: 3000 });
      input.value = '';
      this.archivo = undefined;
      return;
    }

    this.archivo = f;
    this.tipo = name.endsWith('.pdf') ? 'pdf' : 'xlsx';
  }

  subirArchivo() {
    if (!this.archivo) return;
    this.subiendo = true;

    const form = new FormData();
    form.append('archivo', this.archivo);

    this.http.post<{doc_url: string}>(`${this.base}/administracion/libros/upload`, form).subscribe({
      next: (r) => {
        this.docUrl = r.doc_url;
        this.subiendo = false;
        this.snack.open('Archivo cargado', 'OK', { duration: 2000 });
      },
      error: (e) => {
        this.subiendo = false;
        this.snack.open(e?.error?.mensaje || 'Error al subir archivo', 'Cerrar', { duration: 3000 });
      }
    });
  }

  guardarLibro() {
    if (!this.titulo.trim() || !this.docUrl || !this.tipo) {
      this.snack.open('Completa Título y sube el archivo.', 'Cerrar', { duration: 2500 });
      return;
    }
    this.guardando = true;

    const payload = {
      titulo: this.titulo.trim(),
      descripcion: this.descripcion?.trim() || null,
      doc_url: this.docUrl,
      tipo: this.tipo
      // Si luego agregas grado_id / curso_id / materia_id / usuario_id, inclúyelos aquí.
    };

    this.http.post<Libro>(`${this.base}/administracion/libros`, payload).subscribe({
      next: _ => {
        this.guardando = false;
        this.titulo = ''; this.descripcion = ''; this.docUrl = ''; this.tipo = '';
        (document.getElementById('fileInput') as HTMLInputElement).value = '';
        this.archivo = undefined;
        this.listar();
        this.snack.open('Libro guardado', 'OK', { duration: 2000 });
      },
      error: (e) => {
        this.guardando = false;
        this.snack.open(e?.error?.mensaje || 'Error al guardar', 'Cerrar', { duration: 3000 });
      }
    });
  }

  listar() {
    this.http.get<Libro[]>(`${this.base}/administracion/libros`).subscribe({
      next: (rows) => this.data = rows,
      error: () => this.data = []
    });
  }

  // Utilidad para componer URL absoluta (como haces con cv_url)
  fullUrl(doc_url: string) {
    // El archivo es estático en /uploads, servido por el backend
    const apiOrigin = this.base.replace('/api', ''); // http://localhost:5000
    return apiOrigin + doc_url;
  }
}
