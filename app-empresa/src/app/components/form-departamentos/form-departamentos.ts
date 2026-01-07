import { ChangeDetectorRef, Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TipoDepartamentos } from '../../models/tipo-departamentos';

import { ServiceDepartamentos } from '../../services/service-departamentos';

import { ServiceAlert } from '../../service-alert';

import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-form-departamentos',
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './form-departamentos.html',
  styleUrl: './form-departamentos.scss',
})

export class FormDepartamentos {

  ModelDepartamento: WritableSignal<TipoDepartamentos[]> = signal([]);

  criaEditaDepartamento: TipoDepartamentos = {
    id: undefined,
    nome: '', 
    local: '', 
  }

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceDepartamentos: ServiceDepartamentos,
    private cdr: ChangeDetectorRef,
    private alert: ServiceAlert
  ){}

  ngOnInit(): void{
    const id = this.route.snapshot.paramMap.get('id');

    if(id && id !== 'novoDepartamento'){
      this.carregaDepartamentoPorId(id);
    }
  }

  carregaDepartamentoPorId(id: string): void {
    this.serviceDepartamentos.getListaDepartamentosPorId(id).subscribe({
      next: (res: any) => {
        const departamento = res.departamento ? res.departamento : res;

        console.log('Departamento criado!', departamento);

        if(!departamento){
          this.alert.error('Departamento não encontrado');          
          return;
        }

        this.criaEditaDepartamento = departamento

        this.cdr.detectChanges();
      },
      error: error => {console.error('Erro ao carregar departamento: ', error)
      this.alert.error('Erro ao carregar departamento.');  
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
        this.alert.error('Erro ao carregar departamentos.');
      }
    });
  }

  voltarParaLista(): void {
  this.router.navigate(['lista-departamentos']);
  }

    salvarDepartamento(): void {
      if (!this.criaEditaDepartamento.nome || !this.criaEditaDepartamento.local) {
      this.alert.error('Preencha todos os campos obrigatórios.');
      return;
    }

      if (this.criaEditaDepartamento.id){
        this.serviceDepartamentos.putAtualizarFuncionario(this.criaEditaDepartamento.id, this.criaEditaDepartamento).subscribe({
          next: itemAtualizado =>{
            console.log(itemAtualizado)
            this.alert.success('Departamento atualizado com sucesso!');
            this.voltarParaLista();
          },
          error: error => console.error('Erro ao atualizar: ', error)
        });
      } else {
        this.criarDepartamento();
      }
  }

  criarDepartamento(): void{

    if (!this.criaEditaDepartamento.nome || !this.criaEditaDepartamento.local) {
      this.alert.error('Preencha todos os campos obrigatórios.');
      return;
    }

    this.serviceDepartamentos.postCriarFuncionario(this.criaEditaDepartamento).subscribe({
      next: itemCriado => {
        console.log(itemCriado)
        this.alert.success('Departamento criado com sucesso!');
        this.voltarParaLista()
      },
      error: error => {
        console.log(error)
        this.alert.error('Erro ao criar departamento.');
      }
    })
  }



}
