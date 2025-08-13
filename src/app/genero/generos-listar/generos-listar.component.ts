import { Component, OnInit } from '@angular/core';
import { GeneroService } from '../servicio/genero.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MensajeService } from '../servicio/mensaje.service';
import { Genero } from '../genero.model';

@Component({
  selector: 'app-generos-listar',
  templateUrl: './generos-listar.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class GenerosListarComponent implements OnInit {
  generos: Genero[] = [];
  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'info';

  constructor(
    private generoService: GeneroService,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    this.cargarGeneros();

    this.mensaje = this.mensajeService.getMensaje();
    if (this.mensaje) {
      this.tipoMensaje = 'success';
      setTimeout(() => this.mensaje = '', 3000);
    }
    this.mensajeService.clearMensaje();
  }

  cargarGeneros(): void {
    this.generoService.obtenerGeneros().subscribe({
      next: (data) => this.generos = data,
      error: () => this.mensaje = 'Error al obtener géneros'
    });
  }

  eliminarGenero(id: number): void {
    if (confirm('¿Estás seguro de eliminar este género?')) {
      this.generoService.eliminarGenero(id).subscribe({
        next: (mensaje: string) => {
          this.mensaje = mensaje || 'Género eliminado correctamente.';
          this.tipoMensaje = 'success';
          this.cargarGeneros();
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          if (err.status === 409) {
            this.mensaje = typeof err.error === 'string'
              ? err.error
              : 'No se puede eliminar el género porque está relacionado.';
          } else {
            this.mensaje = 'Error al eliminar el género.';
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
