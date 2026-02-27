import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-pagina1',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pagina1.html',
  styleUrls: ['./pagina1.css'],
})
export class Pagina1 {
  nueva: string = '';
  materias: string[] = [];

  agregar() {
    const valor = (this.nueva || '').trim();
    if (!valor) return;
    this.materias.push(valor);
    this.nueva = '';
  }
}
