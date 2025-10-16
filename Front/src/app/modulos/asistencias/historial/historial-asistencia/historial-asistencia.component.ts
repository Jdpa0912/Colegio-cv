import { Component, OnInit } from '@angular/core';
import { AsistenciasService } from '../../../../core/services/asistencias/asistencias.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-historial-asistencia',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatIconModule
  ],
  templateUrl: './historial-asistencia.component.html',
  styleUrls: ['./historial-asistencia.component.scss']
})
export class HistorialAsistenciaComponent implements OnInit {
  fechaSeleccionada: Date | null = null;
  grados: any[] = [];
  cursos: any[] = [];
  asistencias: any[] = [];
  displayedColumns: string[] = ['estudiante', 'fecha', 'estado', 'observacion'];
  cargando = false;
  error = '';

  filtro = {
    grado_id: '',
    grado_nombre: '',
    curso_id: '',
    curso_nombre: ''
  };

  constructor(private asistenciasService: AsistenciasService) {}

  ngOnInit(): void {
    this.fechaSeleccionada = new Date();
    this.asistenciasService.obtenerGrados().subscribe(g => this.grados = g);
  }

  onGradoSeleccionado(): void {
    const gradoId = Number(this.filtro.grado_id);
    const grado = this.grados.find(g => g.id === gradoId);
    this.filtro.grado_nombre = grado?.nombre || '';

    this.cursos = [];
    this.filtro.curso_id = '';
    this.filtro.curso_nombre = '';

    this.asistenciasService.obtenerCursosPorGrado(gradoId)
      .subscribe(c => this.cursos = c);
  }

  onCursoSeleccionado(): void {
    const cursoId = Number(this.filtro.curso_id);
    const curso = this.cursos.find(c => c.id === cursoId);
    this.filtro.curso_nombre = curso?.nombre || '';
  }

  cargarAsistencias(): void {
    if (!this.fechaSeleccionada || !this.filtro.grado_nombre || !this.filtro.curso_nombre) {
      this.error = 'Debe seleccionar fecha, grado y curso.';
      return;
    }
    this.cargando = true;
    this.error = '';

    const fechaStr = this.fechaSeleccionada.toISOString().split('T')[0];

    this.asistenciasService
      .obtenerAsistenciasPorFiltros(fechaStr, this.filtro.grado_nombre, this.filtro.curso_nombre)
      .subscribe({
        next: (data) => {
          this.asistencias = data;
          this.cargando = false;
        },
        error: (err) => {
          this.error = 'Error al obtener las asistencias.';
          console.error(err);
          this.cargando = false;
        }
      });
  }
}
