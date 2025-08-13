// src/app/libro/libro-crear/libro-crear.component.ts
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Libro } from '../libro.model';
import { LibroService } from '../servicio/libro.service';
import { MensajeService } from '../servicio/mensaje.service';
import { AutorService } from '../../autor/servicio/autor.service';
import { EditorialService } from '../../editorial/servicio/editorial.service';
import { GeneroService } from '../../genero/servicio/genero.service';


@Component({
  selector: 'app-libro-crear',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './libro-crear.component.html',
})
export class LibroCrearComponent implements OnInit {
@ViewChild('libroForm') libroForm!: NgForm;
  
  libro: Libro = {
  codigoLibro: '',
  descripcion: '',
  existencias: 0,
  nombreLibro: '',
  precio: 0,
  autor: {
    codigoAutor: '',
    nombreAutor: '',
    nacionalidad: ''
  },
  editorial: {
    codigoEditorial: '',
    contacto: '',
    nombreEditorial: '',
    telefono: '',
  },
  genero: {
    idGenero: -1,
    descripcion: '',
    nombreGenero: ''
    
  }
};



  mensaje: string = '';

  autores: any[] = [];
  editoriales: any[] = [];
  generos: any[] = [];

  constructor(
    private libroService: LibroService,
    private autorService: AutorService,
    private editorialService: EditorialService,
    private generoService: GeneroService,
    private router: Router,
    private mensajeService: MensajeService
  ) {}

  ngOnInit(): void {
    this.autorService.obtenerAutores().subscribe(data => this.autores = data);
    this.editorialService.obtenerEditoriales().subscribe(data => this.editoriales = data);
    this.generoService.obtenerGeneros().subscribe(data => this.generos = data);
  }
  
  
  
  guardarLibro(): void {
  // Validación manual para género, autor y editorial
  if (this.libro.genero.idGenero === -1) {
    this.mensaje = 'Debe seleccionar un género válido.';
    return;
  }

  if (this.libro.autor.codigoAutor === '-1') {
    this.mensaje = 'Debe seleccionar un autor válido.';
    return;
  }

  if (this.libro.editorial.codigoEditorial === '-1') {
    this.mensaje = 'Debe seleccionar una editorial válida.';
    return;
  }

  // Validación del código del libro (opcional)
  const codigoRegex = /^LIB\d{3}$/;
  if (!codigoRegex.test(this.libro.codigoLibro)) {
    this.mensaje = 'El código del libro debe tener el formato LIB seguido de 3 dígitos.';
    return;
  }

  // Si todas las validaciones pasan, hacer la solicitud
  this.libroService.crearLibro(this.libro).subscribe({
    next: () => {
      this.mensajeService.setMensaje('Libro guardado correctamente.');
      this.router.navigate(['/libro/listar']);
    },
    error: (error) => {
      console.error('Error al guardar libro:', error);
      if (error.status === 409) {
        this.mensaje = error.error;
      } else {
        this.mensaje = 'Error al guardar el libro.';
      }
    }
  });
}

}
