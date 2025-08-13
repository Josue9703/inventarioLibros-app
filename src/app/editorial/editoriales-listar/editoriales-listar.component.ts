import { Component, OnInit } from '@angular/core';
import { Editorial } from '../editorial.model';
import { EditorialService } from '../servicio/editorial.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-editoriales-listar',
  templateUrl: './editoriales-listar.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class EditorialesListarComponent implements OnInit {
  editoriales: Editorial[] = [];
  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'info';

  constructor(
    private editorialService: EditorialService,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    this.cargarEditoriales();

    this.mensaje = this.mensajeService.getMensaje();
    if (this.mensaje) {
      this.tipoMensaje = 'success';
      setTimeout(() => this.mensaje = '', 3000);
    }
    this.mensajeService.clearMensaje();
  }

  cargarEditoriales(): void {
    this.editorialService.obtenerEditoriales().subscribe({
      next: (data) => this.editoriales = data,
      error: () => this.mensaje = 'Error al obtener editoriales'
    });
  }

  eliminarEditorial(codigo: string): void {
    if (confirm('¿Estás seguro de eliminar esta editorial?')) {
      this.editorialService.eliminarEditorial(codigo).subscribe({
        next: (mensaje: string) => {
          this.mensaje = mensaje || 'Editorial eliminada correctamente.';
          this.tipoMensaje = 'success';
          this.cargarEditoriales();
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          if (err.status === 409) {
            this.mensaje = typeof err.error === 'string'
              ? err.error
              : 'No se puede eliminar la editorial porque está relacionada.';
          } else {
            this.mensaje = 'Error al eliminar la editorial.';
          }
          this.tipoMensaje = 'danger';
          setTimeout(() => this.mensaje = '', 3000);
        }
      });
    }
  }

  cerrarMensaje(): void {
    this.mensaje = '';
  }
}
