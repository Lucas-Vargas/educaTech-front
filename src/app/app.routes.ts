import { Routes } from '@angular/router';
import { Home } from './home/home';
import { CursoDetalhe } from './curso-detalhe/curso-detalhe';
import { AreaAluno } from './area-aluno/area-aluno';
import { NotFound } from './not-found/not-found';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    {path:'', redirectTo: 'home', pathMatch: 'full'},
    {path:'home', component:Home},
    {path:'cursoDetalhe/:id', component:CursoDetalhe},
    {path:'areaAluno',component:AreaAluno, canActivate: [authGuard]},
    {path:'**', component: NotFound}
];
