import { Component, OnInit } from '@angular/core';
import { Autor } from '../autor.model';
import { AutorService } from '../servicio/autor.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-autores-listar',
  templateUrl: './autores-listar.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class AutoresListarComponent implements OnInit {
  autores: Autor[] = [];
  mensaje: string = '';
  tipoMensaje: 'success' | 'danger' | 'info' = 'info';


  constructor(
    private autorService: AutorService,
    private mensajeService: MensajeService
  ) { }

  ngOnInit(): void {
    this.cargarAutores();

    this.mensaje = this.mensajeService.getMensaje();
    if (this.mensaje) {
      this.tipoMensaje = 'success'; // Siempre es éxito al guardar o editar
      setTimeout(() => this.mensaje = '', 3000);
    }
    this.mensajeService.clearMensaje();
  }


  cargarAutores(): void {
    this.autorService.obtenerAutores().subscribe({
      next: (data) => this.autores = data,
      error: () => this.mensaje = 'Error al obtener autores'
    });
  }

  eliminarAutor(codigo: string): void {
    if (confirm('¿Estás seguro de eliminar este autor?')) {
      this.autorService.eliminarAutor(codigo).subscribe({
        next: (mensaje: string) => {
          this.mensaje = mensaje || 'Autor eliminado correctamente.';
          this.tipoMensaje = 'success';
          this.cargarAutores();

          // Ocultar mensaje después de 3 segundos
          setTimeout(() => this.mensaje = '', 3000);
        },
        error: (err) => {
          if (err.status === 409) {
            this.mensaje = typeof err.error === 'string'
              ? err.error
              : 'No se puede eliminar el autor porque está relacionado.';
          } else {
            this.mensaje = 'Error al eliminar el autor.';
          }
          this.tipoMensaje = 'danger';

          // Ocultar mensaje después de 3 segundos
          setTimeout(() => this.mensaje = '', 3000);
        }
      });
    }
  }

  cerrarMensaje(): void {
    this.mensaje = '';
  }

}

