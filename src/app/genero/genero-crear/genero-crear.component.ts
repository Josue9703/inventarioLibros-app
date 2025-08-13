import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneroService } from '../servicio/genero.service';
import { MensajeService } from '../servicio/mensaje.service';
import { Genero } from '../genero.model';

@Component({
  selector: 'app-genero-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './genero-crear.component.html',
})
export class GeneroCrearComponent {
  genero: Genero = {
    idGenero: 0,
    nombreGenero: '',
    descripcion: '',
  };

  mensaje: string = '';

  constructor(
    private generoService: GeneroService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  guardarGenero(): void {
    this.generoService.crearGenero(this.genero).subscribe({
      next: (response) => {
        this.mensajeService.setMensaje('Género guardado correctamente.');
        this.router.navigate(['/genero/listar']);
      },
      error: (error) => {
        console.error('Error al guardar género:', error);
        if (error.status === 409) {
          this.mensaje = error.error;
        } else {
          this.mensaje = 'Error al guardar el género.';
        }
      }
    });
  }
}
