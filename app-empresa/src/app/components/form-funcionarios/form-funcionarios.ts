import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TipoFuncionarios } from '../../models/tipo-funcionarios';
import { TipoDepartamentos } from '../../models/tipo-departamentos';


import { ServiceFuncionarios } from '../../services/service-funcionarios';
import { ServiceDepartamentos } from '../../services/service-departamentos';
import { ServiceAlert } from '../../service-alert';

import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-form-funcionarios',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './form-funcionarios.html',
  styleUrl: './form-funcionarios.scss',
})

export class FormFuncionarios {

  ModelFuncionario: WritableSignal<TipoFuncionarios[]> = signal([]);
  ModelDepartamento: WritableSignal<TipoDepartamentos[]> = signal([]);

  criaEditaFuncionario: TipoFuncionarios = {
    id: undefined,
    nome: '', 
    cargo: '', 
    salario: 0, 
    departamentoId: '',
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceFuncionarios: ServiceFuncionarios,
    private serviceDepartamentos: ServiceDepartamentos,
    private alert: ServiceAlert
  ){}

  ngOnInit(): void{
    const id = this.route.snapshot.paramMap.get('id');

    if(id && id !== 'novoFuncionario'){
    this.carregaFuncionarioPorId(id);
    }
    this.carregarDepartamentos()
  }

  carregaFuncionarioPorId(id: string): void {
    this.serviceFuncionarios.getListaFuncionariosPorId(id).subscribe({
      next: (res: any) => {
        const funcionario = res.funcionario ? res.funcionario : res;

        console.log('Funcionário criado!', funcionario);

        if (!funcionario){
          this.alert.error('Funcionário não encontrado');
          return;
        }

        this.criaEditaFuncionario = funcionario
      },
      error: error =>{
        console.error('Erro ao carregar funcionário: ', error);
        this.alert.error('Erro ao carregar funcionário.');
      }
    })
  }

  carregarDepartamentos(): void {
    this.serviceDepartamentos.getListaDepartamentos().subscribe({
      next: data => {
        console.log(data);
        this.ModelDepartamento.set(data);
      },
      error: error => {
        console.error('Erro ao carregar departamentos:', error);
        this.alert.error('Erro ao carregar funcionário.');
      }
    });
  }

  voltarParaLista(): void {
  this.router.navigate(['']);
}

  criarFuncionario(): void{

    if (!this.criaEditaFuncionario.nome || !this.criaEditaFuncionario.cargo || !this.criaEditaFuncionario.salario || !this.criaEditaFuncionario.departamentoId) {
    this.alert.error('Preencha todos os campos obrigatórios.');
    return;
    }

    this.serviceFuncionarios.postCriarFuncionario(this.criaEditaFuncionario).subscribe({
      next: itemCriado => {
        console.log(itemCriado)
        this.alert.success('Funcionário criado com sucesso!');
        this.voltarParaLista()
      },
      error: error => {
        console.log(error)
        this.alert.error('Erro ao criar funcionário.');
      }
    })
  }

  salvarFuncionario(): void {

    if (!this.criaEditaFuncionario.nome || !this.criaEditaFuncionario.cargo || !this.criaEditaFuncionario.salario || !this.criaEditaFuncionario.departamentoId) {
    this.alert.error('Preencha todos os campos obrigatórios.');
    return;
    }

    if (this.criaEditaFuncionario.id){
      this.serviceFuncionarios.putAtualizarFuncionario(this.criaEditaFuncionario.id, this.criaEditaFuncionario).subscribe({
        next: itemAtualizado =>{
          console.log(itemAtualizado)
          this.alert.success('Funcionário atualizado com sucesso!');
          this.voltarParaLista();
        },
        error: error =>{
          console.error('Erro ao atualizar: ', error)
          this.alert.error('Erro ao atualizar departamento.');
        }
      });
    } else {
      this.criarFuncionario();
    }
  }
}
