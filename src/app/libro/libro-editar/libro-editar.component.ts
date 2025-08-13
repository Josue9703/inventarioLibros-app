import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Libro } from '../libro.model';
import { Autor } from '../../autor/autor.model';
import { Editorial } from '../../editorial/editorial.model';
import { Genero } from '../../genero/genero.model';
import { LibroService } from '../servicio/libro.service';
import { AutorService } from '../../autor/servicio/autor.service';
import { EditorialService } from '../../editorial/servicio/editorial.service';
import { GeneroService } from '../../genero/servicio/genero.service';
import { MensajeService } from '../servicio/mensaje.service';

@Component({
  selector: 'app-libro-editar',
  templateUrl: './libro-editar.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class LibroEditarComponent implements OnInit {
@ViewChild('libroForm') libroForm!: NgForm;

  libro: Libro = {
    codigoLibro: '',
    descripcion: '',
    existencias: 0,
    nombreLibro: '',
    precio: 0,
    autor: {
      codigoAutor: '-1',
      nombreAutor: '',
      nacionalidad: ''
    },
    editorial: {
      codigoEditorial: '-1',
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
  autores: Autor[] = [];
  editoriales: Editorial[] = [];
  generos: Genero[] = [];

  mensaje: string = '';

  constructor(
    private route: ActivatedRoute,
    private libroService: LibroService,
    private autorService: AutorService,
    private editorialService: EditorialService,
    private generoService: GeneroService,
    private router: Router,
    private mensajeService: MensajeService
  ) { }

  ngOnInit(): void {
    const codigo = this.route.snapshot.paramMap.get('codigo');
    if (codigo) {
      this.libroService.obtenerLibroPorCodigo(codigo).subscribe({
        next: (data) => this.libro = data,
        error: () => this.mensaje = 'No se pudo cargar el libro.'
      });
    }

    this.autorService.obtenerAutores().subscribe(data => this.autores = data);
    this.editorialService.obtenerEditoriales().subscribe(data => this.editoriales = data);
    this.generoService.obtenerGeneros().subscribe(data => this.generos = data);
  }

  actualizarLibro(): void {
    if (!this.libroForm.valid) {
      this.mensaje = 'Por favor, completa todos los campos correctamente.';
      // Opcional: marcar todos los campos como tocados para que se muestren errores
      Object.values(this.libroForm.controls).forEach(control => control.markAsTouched());
      return;
    }

    this.libroService.actualizarLibro(this.libro.codigoLibro, this.libro).subscribe({
      next: () => {
        this.mensajeService.setMensaje('Libro actualizado correctamente.');
        setTimeout(() => this.router.navigate(['/libro/listar']), 1500);
      },
      error: (error) => {
        console.error('Error al actualizar el libro:', error);
        this.mensaje = 'Error al actualizar el libro. Intente nuevamente.';
      }
    });
  }
}
