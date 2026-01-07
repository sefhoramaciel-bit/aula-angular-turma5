import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Departamento } from '../../models/departamento';
import { DepartamentoService } from '../../services/departamento.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-departamentos',
  templateUrl: './form-departamentos.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class FormDepartamentosComponent implements OnInit {
  model: Departamento = { id:'', nome:'', local:'' };
  isEdit = false;

  constructor(private service: DepartamentoService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'novo') {
      this.isEdit = true;
      this.service.getById(id).subscribe(d => this.model = d);
    }
  }

  validar(): boolean {
    if (!this.model.nome) { Swal.fire('Erro','Nome é obrigatório','error'); return false; }
    if (!this.model.local) { Swal.fire('Erro','Local é obrigatório','error'); return false; }
    return true;
  }

  salvar(): void {
    if (!this.validar()) return;
    if (this.isEdit && this.model.id) {
      this.service.putUpdate(this.model.id, this.model).subscribe(()=> {
        Swal.fire('Sucesso','Departamento atualizado','success').then(()=> this.router.navigate(['/departamentos']));
      });
    } else {
      this.service.postCreate(this.model).subscribe(()=> {
        Swal.fire('Sucesso','Departamento criado','success').then(()=> this.router.navigate(['/departamentos']));
      });
    }
  }
}