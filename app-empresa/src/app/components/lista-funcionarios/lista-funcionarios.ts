import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { TipoFuncionarios } from '../../models/tipo-funcionarios';
import { TipoDepartamentos } from '../../models/tipo-departamentos';

import { ServiceFuncionarios } from '../../services/service-funcionarios';
import { ServiceDepartamentos } from '../../services/service-departamentos';

import Swal from 'sweetalert2';
import { ServiceAlert } from '../../service-alert';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-lista-funcionarios',
  standalone: true,
  imports: [FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './lista-funcionarios.html',
  styleUrl: './lista-funcionarios.scss',
})

export class ListaFuncionarios implements OnInit{

  ModelFuncionario: WritableSignal<TipoFuncionarios[]> = signal([]);
  ModelDepartamento: WritableSignal<TipoDepartamentos[]> = signal([]);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceFuncionarios: ServiceFuncionarios,
    private serviceDepartamentos: ServiceDepartamentos,
    private alert: ServiceAlert
  ){}

  ngOnInit(): void {
    this.carregarFuncionarios();
    this.carregarDepartamentos();
  }

  carregarFuncionarios(): void{
    this.serviceFuncionarios.getListaFuncionarios().subscribe({
      next: data => {
        console.log(data)
        this.ModelFuncionario.set(data)

      }, error: error =>{
        console.error('Erro ao carregar funcionários:', error);
        this.alert.error('Erro ao carregar Funcionários.');      }
    });
  }

  carregarDepartamentos(): void {
    this.serviceDepartamentos.getListaDepartamentos().subscribe({
      next: data => {
        console.log(data);
        this.ModelDepartamento.set(data);
      },
      error: error => {
        console.error('Erro ao carregar departamentos:', error);
        this.alert.error('Erro ao carregar departamentos.');      }
    });
  }

  deletarFuncionario(id: string | undefined): void {
    if(!id) {
      this.alert.error('Funcionário não encontrado!')
      return
    } else {

  this.alert.confirmDelete().then(result => {
    if (result.isConfirmed) {
      this.serviceFuncionarios.deleteFuncionario(id).subscribe({
        next: () => {
          this.alert.success('Funcionário excluído.');
          this.carregarFuncionarios();
          this.carregarDepartamentos();
        },
        error: err => {
          console.error(err);
          this.alert.error('Não foi possível excluir o Funcionário.');
        }
      });
    }
  });
  }
}

}
