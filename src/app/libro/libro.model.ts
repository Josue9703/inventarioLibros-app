import { Autor } from "../autor/autor.model";
import { Editorial } from "../editorial/editorial.model";
import { Genero } from "../genero/genero.model";


export interface Libro {
  codigoLibro: string;
  nombreLibro: string;
  existencias: number;
  precio: number; 
  descripcion: string;
  autor: Autor;
  editorial: Editorial;
  genero: Genero;
}
