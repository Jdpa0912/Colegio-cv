import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { NotificacionesService } from '../../../core/services/notificaciones/notificaciones.service';

@Component({
  selector: 'app-notificacion-detalle',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>📩 Detalle de Notificación</h2>

<div mat-dialog-content>
  <p><strong>Mensaje:</strong> {{ data.mensaje }}</p>
  <p><strong>Fecha:</strong> {{ data.creado_en | date:'medium' }}</p>
  <p><strong>Estado:</strong> {{ data.leido ? 'Leído' : 'No leído' }}</p>
</div>

<mat-dialog-actions align="end">
  <button mat-stroked-button color="warn" (click)="eliminar()">
    <mat-icon>delete</mat-icon> Eliminar
  </button>
  <button mat-raised-button color="primary" (click)="cerrar()">
    <mat-icon>close</mat-icon> Cerrar
  </button>
</mat-dialog-actions>

  `
})
export class NotificacionDetalleComponent {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialogRef: MatDialogRef<NotificacionDetalleComponent>,
    private notiService: NotificacionesService
  ) { }

  cerrar() {
    this.dialogRef.close();
  }

  eliminar() {
    this.notiService.eliminar(this.data.id).subscribe({
      next: () => {
        console.log('✅ Notificación eliminada en backend');
        this.dialogRef.close({ eliminar: true });
      },
      error: (err) => {
        console.error('❌ Error al eliminar notificación:', err);
      }
    });
  }
}
