// src/app/autor/autor-crear/autor-crear.component.ts
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Autor } from '../autor.model';
import { AutorService } from '../servicio/autor.service';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-autor-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './autor-crear.component.html',
})
export class AutorCrearComponent {
  autor: Autor = {
    codigoAutor: '',
    nombreAutor: '',
    nacionalidad: '',
  };

  mensaje: string = '';

  constructor(
    private autorService: AutorService,
    private router: Router,
    private mensajeService: MensajeService
  ) { }

  guardarAutor(): void {
    this.autorService.crearAutor(this.autor).subscribe({
      next: (response) => {
        // Este bloque se ejecuta si el autor fue creado correctamente
        this.mensajeService.setMensaje('Autor guardado correctamente.');
        this.router.navigate(['/autor/listar']);
      },
      error: (error) => {
        console.error('Error al guardar autor:', error); // Agrega esto para ver detalles
        if (error.status === 409) {
          this.mensaje = error.error; // Aquí viene el mensaje del backend
        } else {
          this.mensaje = 'Error al guardar el autor.';
        }
      }
    });
  }


}

