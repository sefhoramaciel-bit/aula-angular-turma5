import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';
import { DepartamentoService } from '../../services/departamento.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-funcionarios',
  templateUrl: './funcionarios.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe]
})
export class ListaFuncionariosComponent implements OnInit {
  funcionarios: Funcionario[] = [];
  departamentosMap = new Map<string,string>();

  constructor(
    private funcionarioService: FuncionarioService,
    private departamentoService: DepartamentoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAll();
    this.departamentoService.getAll().subscribe(deps => {
      deps.forEach(d => this.departamentosMap.set(d.id, d.nome));
    });
  }

  loadAll(): void {
    this.funcionarioService.getAll().subscribe(data => this.funcionarios = data);
  }

  editar(id?: string): void {
    if (!id) return;
    this.router.navigate(['/funcionarios', id]);
  }

  criar(): void {
    this.router.navigate(['/funcionarios/novo']);
  }

  deletar(id?: string): void {
    if (!id) return;
    Swal.fire({
      title: 'Confirmar exclusão?',
      text: 'Deseja realmente excluir este funcionário?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir'
    }).then(result => {
      if (result.isConfirmed) {
        this.funcionarioService.delete(id).subscribe(() => {
          Swal.fire('Excluído','Funcionário excluído com sucesso','success');
          this.loadAll();
        });
      }
    });
  }

  nomeDepartamento(id: string | undefined): string {
    if (!id) return '';
    return this.departamentosMap.get(id) || id;
  }
}