import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pruebas',
  imports: [FormsModule],
  templateUrl: './pruebas.component.html',
  styleUrl: './pruebas.component.css'
})
export class PruebasComponent {
  nombre : String = ''
  apellidos : String = ''
  usuarioActivo = {nombre : 'Abner'};

  productos = [
    {id: 1, nombre: 'Paracetamol', precio: 5},
    {id: 2, nombre: 'Ibuprofeno', precio: 8},
    {id: 3, nombre: 'Omeprazol', precio: 12}
  ]
}
