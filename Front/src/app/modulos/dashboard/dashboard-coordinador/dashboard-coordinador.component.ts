// features/coordinador/dashboard-coordinador/dashboard-coordinador.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { CoordinadorFacade } from '../../../core/facades/coordinador.facade';
import { FiltroCursoComponent } from '../../../features/coordinador/filtro-curso/filtro-curso.component';
import { PlanillaAsistenciaComponent } from '../../../features/coordinador/planilla-asistencia/planilla-asistencia.component';
import { ObservacionesComponent } from '../../reportes/observaciones/observaciones.component';

@Component({
  selector: 'app-dashboard-coordinador',
  standalone: true,
  imports: [CommonModule, MatCardModule, FiltroCursoComponent, PlanillaAsistenciaComponent, ObservacionesComponent],
  templateUrl: './dashboard-coordinador.component.html',
  styleUrls: ['./dashboard-coordinador.component.scss']
})
export class DashboardCoordinadorComponent implements OnInit {
  nombreCoordinador = 'coordinador';
  grados:any[]=[]; cursos:any[]=[]; estudiantes:any[]=[];
  mostrarObservaciones = false;

  // ⛑️ NO uses this.facade aquí.
  filtro = { fecha: '', grado_id:'', curso_id:'' };

  constructor(private facade: CoordinadorFacade) {}

  ngOnInit(){
    this.filtro.fecha = this.facade.hoy();             // ✅ ya puedes usar this.facade
    this.facade.grados$().subscribe(g=> this.grados = g);
  }

  cargarCursos(gradoId:number){
    this.facade.cursosPorGrado$(gradoId).subscribe(c => this.cursos = c);
    this.estudiantes = [];
  }

  onFiltro(f: any){
    this.filtro = f;
    const cursoId = Number(f.curso_id);
    if (cursoId){
      this.facade.estudiantesPorCurso$(cursoId).subscribe(ests => this.estudiantes = ests);
    } else {
      this.estudiantes = [];
    }
  }

  onGuardar(filas: {estudiante_id:number; estado:string; observacion?:string}[]){
    const payload = {
      curso_id: Number(this.filtro.curso_id),
      fecha: this.filtro.fecha,
      asistencias: filas
    };
    this.facade.registrarAsistencias(payload).subscribe((res:any)=>{
      const omitidos = res?.omitidos || [];
      alert(omitidos.length ? 'Algunas asistencias ya existían y se omitieron.' : 'Asistencias registradas correctamente');
      this.estudiantes = [];
    });
  }
}
