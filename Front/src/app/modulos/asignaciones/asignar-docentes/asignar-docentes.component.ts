import { Component, OnInit } from '@angular/core';
import { AsignacionesService } from '../../../core/services/asignaciones/asignaciones.service';
import { UsuarioService } from '../../../core/services/usuario/usuario.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { Observable, of } from 'rxjs';

import { map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-asignar-docentes',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    MatAutocompleteModule
  ],
  templateUrl: './asignar-docentes.component.html',
  styleUrls: ['./asignar-docentes.component.scss']
})
export class AsignarDocentesComponent implements OnInit {
  docenteSeleccionado: any = null;
  materiasSeleccionadas: number[] = [];
  listaDocentes: any[] = [];
  listaMaterias: any[] = [];
  mensaje: string = '';
  asignaciones: any[] = [];


  docentesFiltrados$: Observable<any[]> = of([]);

  constructor( private usuarioService: UsuarioService, private asignacionesService: AsignacionesService) {}

  ngOnInit(): void {
  this.cargarDatos(); 
  this.usuarioService.obtenerTodosLosDocentes().subscribe(data => {
    this.listaDocentes = data;
  });

  this.asignacionesService.obtenerTodasLasMaterias().subscribe(data => {
    this.listaMaterias = data;
  });
}


  toggleMateriaSeleccionada(materia_id: number, seleccionado: boolean) {
  if (seleccionado) {
    this.materiasSeleccionadas.push(materia_id);
  } else {
    this.materiasSeleccionadas = this.materiasSeleccionadas.filter(id => id !== materia_id);
  }
}


  cargarDatos(): void {
    // Obtener todos los docentes (no dependas de materia)
    this.usuarioService.obtenerTodosLosDocentes().subscribe(d => {
      console.log('Asignaciones recibidas:', d);
      this.listaDocentes = d;
      this.docentesFiltrados$ = of(this.listaDocentes);
    });

    // Obtener todas las materias
    this.asignacionesService.obtenerTodasLasMaterias().subscribe(m => {
      this.listaMaterias = m;
    });

    // Obtener asignaciones actuales (opcional)
      this.usuarioService.obtenerDocentesConMaterias().subscribe(asigs => {
    console.log('Asignaciones recibidas:', asigs);
    this.asignaciones = asigs;
  });

    this.usuarioService.obtenerDocentesConMaterias().subscribe(asigs => {
  console.log('Docentes recibidos:', asigs);
  this.asignaciones = asigs;
});


  }

  filtrarDocentes(event: any): void {
    const valor = event.target.value?.toLowerCase() || '';
    this.docentesFiltrados$ = of(
      this.listaDocentes.filter(d => d.nombre.toLowerCase().includes(valor))
    );
  }

  guardar(): void {
  this.materiasSeleccionadas.forEach(materia_id => {
    const asignacion = {
      usuario_id: this.docenteSeleccionado.id,
      materia_id: materia_id
    };

    this.asignacionesService.crearAsignacionMateria(asignacion).subscribe({
      next: (resp) => {
        console.log('Materia asignada correctamente', resp);
      },
      error: (err) => {
        console.error('Error al asignar materia', err?.error?.error || err.message);
      }
    });
  });

  // Limpiar formulario
  this.docenteSeleccionado = null;
  this.materiasSeleccionadas = [];
}

}
