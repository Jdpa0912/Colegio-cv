import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatInputModule } from '@angular/material/input';

import { ObservacionesService } from '../../../core/services/reportes/observaciones/observaciones.service';
import { AuthService } from '../../../core/services/auth/auth.service';

type Obs = {
  id: number;
  usuario_id: number;
  estudiante: string;
  texto: string;
  tipo: string;
  notificar: boolean;
  fecha: string | Date;
  autor: string;
  rol: string;
};

type GrupoObs = {
  usuario_id: number;
  estudiante: string;
  count: number;
  items: Obs[];
};

@Component({
  standalone: true,
  selector: 'app-observaciones',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCardModule,
    MatCheckboxModule,
    MatInputModule,
    MatDividerModule
  ],
  templateUrl: './observaciones.component.html',
  styleUrls: ['./observaciones.component.scss']
})
export class ObservacionesComponent implements OnInit {
  // existentes
  rolUsuario = '';
  usuario_id = '';
  estudiantes: any[] = [];
  observaciones: Obs[] = [];
  estudianteSeleccionado = '';

  observacion = {
    usuario_id: '',
    texto: '',
    notificar: false
  };

  usarVistaAgrupada = true;

  // Agrupación + filtro por NOMBRE
  grupos: GrupoObs[] = [];
  abiertos = new Set<number>();
  filtroNombre: string = '';

  constructor(
    private authService: AuthService,
    private observacionesService: ObservacionesService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    this.rolUsuario = user?.rol?.toLowerCase() || '';
    this.usuario_id = user?.id || '';
    console.log('Usuario actual:', user);
    console.log('Rol detectado:', this.rolUsuario);

    this.cargarEstudiantes();
    this.cargarObservaciones();
  }

  cargarEstudiantes() {
    this.observacionesService
      .listarEstudiantes()
      .subscribe((data) => (this.estudiantes = data));
  }

  cargarObservaciones() {
    const vistaGlobal = ['rector', 'coordinador', 'psico'];

    const req$ = vistaGlobal.includes(this.rolUsuario)
      ? this.observacionesService.listar() // trae todas
      : this.observacionesService.listarPorUsuario(Number(this.usuario_id));

    req$.subscribe(data => {
      console.log(
        `Historial recibido (${vistaGlobal.includes(this.rolUsuario) ? 'global' : 'usuario'}):`,
        data
      );
      this.observaciones = Array.isArray(data) ? (data as Obs[]) : [];
      this.reagrupar();
    });
  }

  // -------- Agrupación / Filtro por NOMBRE / Expandir --------
  private reagrupar() {
    const mapa = new Map<number, GrupoObs>();

    const base = this.observaciones;
    const fuente = this.filtroNombre.trim()
      ? base.filter(o =>
          o.estudiante?.toLowerCase().includes(this.filtroNombre.toLowerCase())
        )
      : base;

    for (const o of fuente) {
      if (!mapa.has(o.usuario_id)) {
        mapa.set(o.usuario_id, {
          usuario_id: o.usuario_id,
          estudiante: o.estudiante,
          count: 0,
          items: []
        });
      }
      const g = mapa.get(o.usuario_id)!;
      g.items.push(o);
      g.count++;
    }

    this.grupos = Array.from(mapa.values())
      .sort((a, b) => a.estudiante.localeCompare(b.estudiante))
      .map(g => ({
        ...g,
        items: g.items.sort((x, y) => +new Date(y.fecha) - +new Date(x.fecha))
      }));
  }

  toggle(usuario_id: number) {
    if (this.abiertos.has(usuario_id)) this.abiertos.delete(usuario_id);
    else this.abiertos.add(usuario_id);
  }

  // llamado por el filtro de NOMBRE en el HTML
  onFiltrarPorNombre() {
    this.abiertos.clear();
    this.reagrupar();
    // abre los grupos cuyo nombre coincide
    for (const g of this.grupos) {
      if (g.estudiante.toLowerCase().includes(this.filtroNombre.toLowerCase())) {
        this.abiertos.add(g.usuario_id);
      }
    }
  }

  limpiarFiltroNombre() {
    this.filtroNombre = '';
    this.onFiltrarPorNombre();
  }

  // -------- Lo que ya tenías --------
  guardar() {
    const user = this.authService.getCurrentUser();
    const payload = {
      ...this.observacion,
      tipo: this.rolUsuario.toLowerCase(),
      creado_por: user?.id
    };

    console.log('Payload enviado al backend:', payload);

    this.observacionesService.crearObservacion(payload).subscribe(() => {
      alert('Observación registrada');
      this.observacion = { usuario_id: '', texto: '', notificar: false };
      this.cargarObservaciones();
    });
  }

  // Select de PSICO (por estudiante específico)
  buscarPorEstudiante(id: string) {
    this.observacionesService
      .listarPorUsuario(Number(id))
      .subscribe((rows) => {
        const items = Array.isArray(rows) ? (rows as Obs[]) : [];
        if (!items.length) {
          this.grupos = [];
          this.abiertos.clear();
          return;
        }
        // Construye un solo grupo con ese estudiante
        const grupo: GrupoObs = {
          usuario_id: items[0].usuario_id,
          estudiante: items[0].estudiante,
          count: items.length,
          items: items.sort((a, b) => +new Date(b.fecha) - +new Date(a.fecha))
        };
        this.grupos = [grupo];
        this.abiertos.clear();
        this.abiertos.add(grupo.usuario_id);
      });
  }
}
