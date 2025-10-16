import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificacionesService } from '../../../core/services/notificaciones/notificaciones.service';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ObservacionesService } from '../../../core/services/reportes/observaciones/observaciones.service';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { NotificacionDetalleComponent } from '../../../shared/dialogs/notificacion-detalle/notificacion-detalle.component';
import { ObservacionDetalleComponent } from '../../../shared/dialogs/observacion-detalle/observacion-detalle.component';

@Component({
  selector: 'app-notificaciones',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    FormsModule,
    MatCheckboxModule,
    MatButtonModule
  ],
  templateUrl: './notificaciones.component.html',
  styleUrls: ['./notificaciones.component.scss']
})
export class NotificacionesComponent implements OnInit {
  vista: 'notificaciones' | 'observaciones' = 'notificaciones';
  notificaciones: any[] = [];
  observaciones: any[] = [];
  verSoloNoLeidas = false;
  usuarioId!: number;

  constructor(
    private notiService: NotificacionesService,
    private obsService: ObservacionesService,
    private authService: AuthService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user?.id) {
      this.usuarioId = parseInt(user.id);
      this.cargarNotificaciones(); // arranca mostrando notificaciones
    }
  }

  // === CARGA DE DATOS ===
  cargarNotificaciones(): void {
    this.notiService.obtener(this.usuarioId).subscribe({
      next: (res: any) => (this.notificaciones = res),
      error: (err) => console.error('❌ Error cargando notificaciones:', err)
    });
  }

  cargarObservaciones(): void {
    this.obsService.obtener(this.usuarioId).subscribe({
      next: (res: any) => (this.observaciones = res),
      error: (err) => console.error('❌ Error cargando observaciones:', err)
    });
  }

  // === SWITCH ENTRE VISTAS ===
  cambiarVista(v: 'notificaciones' | 'observaciones'): void {
    this.vista = v;
    if (v === 'notificaciones') {
      this.cargarNotificaciones();
    } else {
      this.cargarObservaciones();
    }
  }

  // === NOTIFICACIONES ===
  notificacionesFiltradas() {
    return this.verSoloNoLeidas
      ? this.notificaciones.filter((n) => !n.leido)
      : this.notificaciones;
  }

  marcarTodasComoLeidas() {
    this.notificaciones
      .filter((n) => !n.leido)
      .forEach((noti) => {
        this.notiService.actualizarLeido(noti.id, true).subscribe(() => {
          noti.leido = true;
        });
      });
  }

  abrirDetalleNoti(noti: any) {
    if (!noti.leido) {
      this.notiService.actualizarLeido(noti.id, true).subscribe(() => {
        noti.leido = true;
      });
    }

    const dialogRef = this.dialog.open(NotificacionDetalleComponent, {
      width: '400px',
      data: noti
    });

    dialogRef.afterClosed().subscribe((res) => {
      if (res?.eliminar) {
        this.notificaciones = this.notificaciones.filter((n) => n.id !== noti.id);
      }
    });
  }

  // === OBSERVACIONES ===
  abrirDetalleObs(obs: any) {
    const dialogRef = this.dialog.open(ObservacionDetalleComponent, {
      width: '400px',
      data: obs
    });

    dialogRef.afterClosed().subscribe((res) => {
      if (res?.eliminar) {
        this.observaciones = this.observaciones.filter((o) => o.id !== obs.id);
      }
    });
  }
}
