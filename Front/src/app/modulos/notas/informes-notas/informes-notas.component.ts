import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../../app/core/services/auth/auth.service';

@Component({
  selector: 'app-informes-notas',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatSelectModule,
    FormsModule
  ],
  templateUrl: './informes-notas.component.html',
  styleUrls: ['./informes-notas.component.scss']
})
export class InformesNotasComponent implements OnInit {
  estudiantes: any[] = [];
  estudianteSeleccionadoId: number | null = null;

  notas: any[] = [];
  notasFiltradas: any[] = [];

  periodos: string[] = [];
  materias: string[] = [];

  filtroPeriodo: string = '';
  filtroMateria: string = '';

  columnas: string[] = ['materia', 'tipo', 'valor', 'periodo'];

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    this.authService.getUser().subscribe((usuario) => {
      const docenteId = usuario?.id;
      if (docenteId) {
        this.http
          .get<any[]>(`${environment.apiUrl}/usuarios/docentes/${docenteId}/estudiantes`)
          .subscribe((res) => {
            this.estudiantes = res;
          });
      }
    });
  }

  cargarNotas(): void {
    if (!this.estudianteSeleccionadoId) return;

    this.http
      .get<any[]>(`${environment.apiUrl}/notas/estudiante/${this.estudianteSeleccionadoId}`)
      .subscribe((res) => {
        this.notas = res;
        this.notasFiltradas = [...res];
        this.periodos = [...new Set(res.map((n) => n.periodo))];
        this.materias = [...new Set(res.map((n) => n.materia))];
      });
  }

  filtrarNotas(): void {
    this.notasFiltradas = this.notas.filter((nota) => {
      const coincidePeriodo = this.filtroPeriodo ? nota.periodo === this.filtroPeriodo : true;
      const coincideMateria = this.filtroMateria ? nota.materia === this.filtroMateria : true;
      return coincidePeriodo && coincideMateria;
    });
  }

  limpiarFiltros(): void {
    this.filtroPeriodo = '';
    this.filtroMateria = '';
    this.notasFiltradas = [...this.notas];
  }
}
