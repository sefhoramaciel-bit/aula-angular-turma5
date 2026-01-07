import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Funcionario } from '../../models/funcionario';
import { FuncionarioService } from '../../services/funcionario.service';
import { Departamento } from '../../models/departamento';
import { DepartamentoService } from '../../services/departamento.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-funcionarios',
  templateUrl: './form-funcionarios.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class FormFuncionariosComponent implements OnInit {
  model: Funcionario = { nome:'', cargo:'', salario:0, departamentoId:'' };
  departamentos: Departamento[] = [];
  isEdit = false;

  constructor(
    private service: FuncionarioService,
    private depService: DepartamentoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.depService.getAll().subscribe(d => this.departamentos = d);
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'novo') {
      this.isEdit = true;
      this.service.getById(id).subscribe(f => {
        this.model = f;
      });
    }
  }

  validar(): boolean {
    if (!this.model.nome) { Swal.fire('Erro','Nome é obrigatório','error'); return false; }
    if (!this.model.cargo) { Swal.fire('Erro','Cargo é obrigatório','error'); return false; }
    if (!this.model.salario || this.model.salario <= 0) { Swal.fire('Erro','Salário inválido','error'); return false; }
    if (!this.model.departamentoId) { Swal.fire('Erro','Selecione um departamento','error'); return false; }
    return true;
  }

  salvar(): void {
    if (!this.validar()) return;

    if (this.isEdit && this.model.id) {
      this.service.putUpdate(this.model.id, this.model).subscribe(() => {
        Swal.fire('Sucesso','Funcionário atualizado','success').then(()=> this.router.navigate(['/funcionarios']));
      });
    } else {
      this.service.postCreate(this.model).subscribe(()=> {
        Swal.fire('Sucesso','Funcionário criado','success').then(()=> this.router.navigate(['/funcionarios']));
      });
    }
  }
}