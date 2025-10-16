import { Component, OnInit } from '@angular/core';
import { AsistenciasService } from '../../../core/services/asistencias/asistencias.service';
import { AsignacionesService } from '../../../core/services/asignaciones/asignaciones.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ObservacionesComponent } from '../../reportes/observaciones/observaciones.component';


@Component({
  selector: 'app-registro',
  standalone: true,                     // 👈 agrega esto
  imports: [                           // ya los tienes
    MatCardModule, MatFormFieldModule, MatSelectModule,
    MatInputModule, MatButtonModule, FormsModule, CommonModule,
    ObservacionesComponent
  ],
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss']
})

export class RegistroComponent implements OnInit {
  vistaActual: 'observaciones' | null = null;

  grados: any[] = [];
  cursos: any[] = [];
  estudiantes: any[] = [];

  selected = {
    grado_id: '',
    grado_nombre: '',
    curso_id: '',
    curso_nombre: '',
    fecha: this.getHoy(),
  };

  asistencias: any[] = [];

  constructor(
    private asistenciasService: AsistenciasService,
    private asignacionesService: AsignacionesService
  ) {}

  ngOnInit(): void {
    this.asignacionesService.obtenerGrados().subscribe(g => this.grados = g);
  }

  getHoy(): string {
    return new Date().toISOString().split('T')[0];
  }

  onGradoSeleccionado() {
    const grado = this.grados.find(g => g.id == this.selected.grado_id);
    this.selected.grado_nombre = grado?.nombre || '';
    this.cursos = [];
    this.estudiantes = [];
    this.selected.curso_id = '';

    this.asignacionesService
      .obtenerCursosPorGrado(Number(this.selected.grado_id))
      .subscribe(c => this.cursos = c);
  }

  onCursoSeleccionado() {
    const curso = this.cursos.find(c => c.id == this.selected.curso_id);
    this.selected.curso_nombre = curso?.nombre || '';

    this.asistenciasService
      .obtenerEstudiantesPorCurso(Number(this.selected.curso_id))
      .subscribe(estudiantes => {
        this.estudiantes = estudiantes;
        this.asistencias = estudiantes.map(est => ({
          estudiante_id: est.id,
          nombre: est.nombre,
          estado: 'Presente',
          observacion: ''
        }));
      });
  }

  mostrarVista(vista: 'observaciones' ) {
    this.vistaActual = this.vistaActual === vista ? null : vista;
  }

 guardar() {
  const payload = {
    curso_id: this.selected.curso_id,
    fecha: this.selected.fecha,
    asistencias: this.asistencias.map(a => ({
      estudiante_id: a.estudiante_id,
      estado: a.estado,
      observacion: a.observacion
    }))
  };

  this.asistenciasService.registrarAsistencias(payload).subscribe((res: any) => {
    const omitidos = res.omitidos || [];

    if (omitidos.length > 0) {
      const nombres = this.asistencias
        .filter(a => omitidos.includes(a.estudiante_id))
        .map(a => a.nombre)
        .join(', ');

      alert(`Ya existía asistencia para: ${nombres}`);
    } else {
      alert('Asistencias registradas correctamente');
    }

    this.estudiantes = [];
    this.asistencias = [];
  });
}
}
