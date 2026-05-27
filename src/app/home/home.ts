import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  cursos=[
    {id: 1, nome: 'Angular'},
    {id: 2, nome: 'Python'},
    {id: 3, nome: 'SQL'}
  ]
}
