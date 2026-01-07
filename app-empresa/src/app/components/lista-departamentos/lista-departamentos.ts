import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { TipoDepartamentos } from '../../models/tipo-departamentos';

import { ServiceDepartamentos } from '../../services/service-departamentos';

import { ServiceAlert } from '../../service-alert';

import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-lista-departamentos',
  standalone: true,
  imports: [FormsModule, RouterLink, MatButtonModule, MatIconModule, MatTableModule],
  templateUrl: './lista-departamentos.html',
  styleUrl: './lista-departamentos.scss',
})

export class ListaDepartamentos {
  
  ModelDepartamento: WritableSignal<TipoDepartamentos[]> = signal([]);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceDepartamentos: ServiceDepartamentos,
    private alert: ServiceAlert
  ){}

  ngOnInit(): void {
    this.carregarDepartamentos();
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

  deletarDepartamentos(id: string | undefined): void {
    if(!id) {
      this.alert.error('Departamento não encontrado!');
      return
    } else {

    this.alert.confirmDelete('Confirmar exclusão?', 'Este departamento será permanentemente removido.').then(result => {
      if (result.isConfirmed) {
        this.serviceDepartamentos.deleteDepartamento(id).subscribe({
          next: dados => {
            console.log(dados);
            this.alert.success('Departamento excluído com sucesso!');
            this.carregarDepartamentos();
          },
          error: error => {
            console.error(error);
            this.alert.error('Erro ao excluir departamento.');
          }
        });
      }
    });
  }
  }

}
