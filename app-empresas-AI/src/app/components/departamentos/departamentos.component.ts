import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Departamento } from '../../models/departamento';
import { DepartamentoService } from '../../services/departamento.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-lista-departamentos',
  templateUrl: './departamentos.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ListaDepartamentosComponent implements OnInit {
  departamentos: Departamento[] = [];
  
  constructor(private service: DepartamentoService, private router: Router) {}

  ngOnInit(): void { 
    this.loadAll(); 
  }

  loadAll(): void { 
    this.service.getAll().subscribe(d => this.departamentos = d); 
  }

  criar(): void { 
    this.router.navigate(['/departamentos/novo']); 
  }

  editar(id?: string): void { 
    if (id) this.router.navigate(['/departamentos', id]); 
  }

  deletar(id?: string): void {
    if (!id) return;
    Swal.fire({
      title: 'Confirmar exclusão?',
      text: 'Deseja realmente excluir este departamento?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir'
    }).then(result => {
      if (result.isConfirmed) {
        this.service.delete(id).subscribe(()=> {
          Swal.fire('Excluído','Departamento excluído','success');
          this.loadAll();
        });
      }
    });
  }
}