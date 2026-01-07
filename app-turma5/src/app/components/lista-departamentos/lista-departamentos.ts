import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { DepartamentoService } from '../../services/departamento-service';
import { Departamento } from '../../models/tipo-departamento';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lista-departamentos',
  imports: [FormsModule],
  templateUrl: './lista-departamentos.html',
  styleUrl: './lista-departamentos.scss',
})
export class ListaDepartamentos implements OnInit{

  departamentos: WritableSignal<Departamento[]> = signal ([])

  //propriedade para criar departamento
  nomeCategoria: string = '';

  constructor (

    private departamentoService: DepartamentoService,
  ) {}

    ngOnInit(): void {

    this.carregarDepartamentos()
  }

  
  carregarDepartamentos(): void{
    this.departamentoService.getDepartamentos().subscribe({
      next: dados => {
        console.log(dados)
        this.departamentos.set(dados)

      }, error: error =>{
          console.log(error)
      }
    })
  }

  nomeDepartamento: string = '';

  mudaNome(): void{

    this.nomeDepartamento = 'teste'
  }


//Post para criar um departamento
  criarDepartamento(): void{

    let objParaEnviar: Departamento = {
      departamento: this.nomeCategoria
    }
    this.departamentoService.postCriarDepartamento(objParaEnviar).subscribe({
      next: itemCriado => {
        console.log(itemCriado)
        alert('Departamento criado')
        this.carregarDepartamentos()
      },
      error: error => {
        console.log(error)
      }
    })

  }

}
