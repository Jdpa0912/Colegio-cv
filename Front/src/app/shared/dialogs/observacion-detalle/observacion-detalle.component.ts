import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ObservacionesService } from '../../../core/services/reportes/observaciones/observaciones.service';

@Component({
  selector: 'app-observacion-detalle',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  template: `
    <h2 mat-dialog-title>📋 Detalle de Observación</h2>

<div mat-dialog-content>
  <p><strong>Texto:</strong> {{ data.texto }}</p>
  <p><strong>Tipo:</strong> {{ data.tipo }}</p>
  <p><strong>Fecha:</strong> {{ data.fecha | date:'medium' }}</p>
  <p><strong>Creado por:</strong> {{ data.autor }} ({{ data.rol }})</p>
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
export class ObservacionDetalleComponent {
  constructor(
    private dialogRef: MatDialogRef<ObservacionDetalleComponent>,
    private obsService: ObservacionesService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  cerrar() {
    this.dialogRef.close();
  }

  eliminar() {
    this.obsService.eliminar(this.data.id).subscribe({
      next: () => this.dialogRef.close({ eliminar: true }),
      error: (err) => console.error('Error al eliminar observación:', err)
    });
  }

}
