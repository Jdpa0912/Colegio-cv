import { Injectable } from '@angular/core';
import { AsignacionesService } from '../services/asignaciones/asignaciones.service';
import { AsistenciasService } from '../services/asistencias/asistencias.service';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CoordinadorFacade {
  constructor(
    private asignSrv: AsignacionesService,
    private asisSrv: AsistenciasService
  ) {}

  hoy(): string {
    return new Date().toISOString().split('T')[0];
  }

  grados$(): Observable<any[]> {
    return this.asignSrv.obtenerGrados();
  }

  cursosPorGrado$(gradoId: number): Observable<any[]> {
    if (!gradoId) return of([]);
    return this.asignSrv.obtenerCursosPorGrado(gradoId);
  }

  estudiantesPorCurso$(cursoId: number): Observable<any[]> {
    if (!cursoId) return of([]);
    return this.asisSrv.obtenerEstudiantesPorCurso(cursoId);
  }

  registrarAsistencias(payload: {
    curso_id: number | string;
    fecha: string;
    asistencias: { estudiante_id: number; estado: string; observacion?: string }[];
  }) {
    return this.asisSrv.registrarAsistencias(payload);
  }
}
