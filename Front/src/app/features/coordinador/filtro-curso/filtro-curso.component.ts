// features/coordinador/filtro-curso/filtro-curso.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-filtro-curso',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatSelectModule, MatInputModule],
  templateUrl: './filtro-curso.component.html',
  styleUrls: ['./filtro-curso.component.scss']
})
export class FiltroCursoComponent {
  @Input() grados: any[] = [];
  @Input() cursos: any[] = [];

  @Output() solicitarCursos = new EventEmitter<number>(); // grado_id
  @Output() cambio = new EventEmitter<{fecha:string, grado_id:any, curso_id:any}>();

  filtro = { fecha: new Date().toISOString().split('T')[0], grado_id: '', curso_id: '' };

  onGradoChange(){
    const id = Number(this.filtro.grado_id);
    if (id) this.solicitarCursos.emit(id);
    this.filtro.curso_id = '';
    this.emitir();
  }
  emitir(){ this.cambio.emit({ ...this.filtro }); }
}
