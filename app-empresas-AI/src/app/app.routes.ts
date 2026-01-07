import { Routes } from '@angular/router';
import { ListaFuncionariosComponent } from './components/funcionarios/funcionarios.component';
import { ListaDepartamentosComponent } from './components/departamentos/departamentos.component';
import { FormFuncionariosComponent } from './components/form-funcionarios/form-funcionarios.component';
import { FormDepartamentosComponent } from './components/form-departamentos/form-departamentos.component';

export const routes: Routes = [
  { path: 'funcionarios', component: ListaFuncionariosComponent },
  { path: 'funcionarios/novo', component: FormFuncionariosComponent },
  { path: 'funcionarios/:id', component: FormFuncionariosComponent },
  { path: 'departamentos', component: ListaDepartamentosComponent },
  { path: 'departamentos/novo', component: FormDepartamentosComponent },
  { path: 'departamentos/:id', component: FormDepartamentosComponent },
  { path: '', redirectTo: '/funcionarios', pathMatch: 'full' },
  { path: '**', redirectTo: '/funcionarios' }
];