import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-curso-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './curso-detalhe.html',
  styleUrl: './curso-detalhe.css',
})
export class CursoDetalhe {
  @Input() id!: string;
  teste:string = this.id;
  private router = inject(Router);  
  
  voltar() {
    this.router.navigate(['/home']);
  }
}

