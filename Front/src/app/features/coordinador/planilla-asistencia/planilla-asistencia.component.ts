// features/coordinador/planilla-asistencia/planilla-asistencia.component.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

type Row = { estudiante_id:number; nombre:string; estado:string; observacion?:string };

@Component({
  selector: 'app-planilla-asistencia',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule],
  templateUrl: './planilla-asistencia.component.html',
  styleUrls: ['./planilla-asistencia.component.scss']
})
export class PlanillaAsistenciaComponent {
  @Input({ required:true }) set estudiantes(value: any[]|null){
    this.filas = (value || []).map(e => ({
      estudiante_id: e.id,
      nombre: e.nombre,
      estado: 'Presente',
      observacion: ''
    }));
  }
  @Output() guardar = new EventEmitter<Row[]>();

  filas: Row[] = [];
  track = (_:number, it:Row)=> it.estudiante_id;
  emitirGuardar(){ this.guardar.emit(this.filas); }
}
