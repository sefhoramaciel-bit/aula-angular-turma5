import { Routes } from '@angular/router';

import { ListaFuncionarios } from './components/lista-funcionarios/lista-funcionarios';
import { FormFuncionarios } from './components/form-funcionarios/form-funcionarios';
import { ListaDepartamentos } from './components/lista-departamentos/lista-departamentos';
import { FormDepartamentos } from './components/form-departamentos/form-departamentos';

export const routes: Routes = [
    {path: '', component: ListaFuncionarios},
    {path: 'form-funcionarios/:id', component: FormFuncionarios},
    {path: 'lista-departamentos', component: ListaDepartamentos},
    {path: 'form-departamentos/:id', component: FormDepartamentos},
];
