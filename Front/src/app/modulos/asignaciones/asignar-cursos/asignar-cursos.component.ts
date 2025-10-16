import { Component, OnInit } from '@angular/core';
import { AsignacionesService } from '../../../core/services/asignaciones/asignaciones.service';
import { UsuarioService } from '../../../core/services/usuario/usuario.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-asignar-cursos',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatListModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './asignar-cursos.component.html',
  styleUrls: ['./asignar-cursos.component.scss']
})
export class AsignarCursosComponent implements OnInit {
  grados: any[] = [];
  cursos: any[] = [];
  materias: any[] = [];
  docentes: any[] = [];
  asignaciones: any[] = [];

  nueva = {
    grado_id: '',
    grado_nombre: '',
    curso_id: '',
    curso_nombre: '',
    materia_id: '',
    materia_nombre: '',
    docente_id: '',
    salon: ''
  };

  constructor(private usuarioService: UsuarioService, private asignacionesService: AsignacionesService) {}

  ngOnInit(): void {
    this.asignacionesService.obtenerGrados().subscribe(g => this.grados = g);
    this.cargarAsignaciones();
  }

  onGradoSeleccionado() {
    const gradoId = Number(this.nueva.grado_id);
    const grado = this.grados.find(g => g.id == gradoId);
    this.nueva.grado_nombre = grado?.nombre || '';

    this.cursos = [];
    this.materias = [];
    this.docentes = [];
    this.nueva.curso_id = '';
    this.nueva.materia_id = '';
    this.nueva.docente_id = '';

    this.asignacionesService.obtenerCursosPorGrado(gradoId).subscribe(c => this.cursos = c);
  }

  onCursoSeleccionado() {
    const cursoId = Number(this.nueva.curso_id);
    const curso = this.cursos.find(c => c.id == cursoId);
    this.nueva.curso_nombre = curso?.nombre || '';

    this.materias = [];
    this.docentes = [];
    this.nueva.materia_id = '';
    this.nueva.docente_id = '';

    this.asignacionesService
      .obtenerMateriasPorCurso(cursoId)
      .subscribe(m => this.materias = m);
  }

  onMateriaSeleccionada() {
  const materia = this.materias.find(m => m.id == this.nueva.materia_id);
  this.nueva.materia_nombre = materia?.nombre || '';
  this.usuarioService.obtenerDocentesPorMateria(this.nueva.materia_id)
    .subscribe(d => this.docentes = d);
}

  guardar() {
    if (!this.nueva.docente_id || !this.nueva.grado_id || !this.nueva.curso_id || !this.nueva.materia_id) return;

    const nuevaAsignacion = {
      docente_id: this.nueva.docente_id,
      curso_id: this.nueva.curso_id,
      materia_id: this.nueva.materia_id,
      grado_id: this.nueva.grado_id,
      salon: this.nueva.salon || ''
    };

    this.asignacionesService.crearAsignacion(nuevaAsignacion).subscribe(() => {
      this.resetFormulario();
      this.cargarAsignaciones();
    });
  }

  resetFormulario() {
    this.nueva = {
      grado_id: '',
      grado_nombre: '',
      curso_id: '',
      curso_nombre: '',
      materia_id: '',
      materia_nombre: '',
      docente_id: '',
      salon: ''
    };
    this.cursos = [];
    this.materias = [];
    this.docentes = [];
  }

  cargarAsignaciones() {
    this.asignacionesService.obtenerAsignaciones().subscribe(data => {
      this.asignaciones = data;
    });
  }

  eliminar(id: number) {
    this.asignacionesService.eliminarAsignacion(id).subscribe(() => {
      this.cargarAsignaciones();
    });
  }
}
