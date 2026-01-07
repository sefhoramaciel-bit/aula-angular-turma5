import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { GestorService } from '../../services/gestor-service';
import { DepartamentoService } from '../../services/departamento-service';

import { Gestor } from '../../models/tipo-gestor';
import { Departamento } from '../../models/tipo-departamento';


@Component({
  selector: 'app-lista-gestores',
  imports: [FormsModule],
  templateUrl: './lista-gestores.html',
  styleUrl: './lista-gestores.scss',
})

export class ListaGestores implements OnInit {

  gestores: WritableSignal<Gestor[]> = signal([])
  departamento: WritableSignal<Departamento[]> = signal ([])

  //propriedades para criar gestor
  // nome: string = '';
  // email: string = '';
  // cargo: string = '';
  // departamentoId: string = '';

  objParaEnviar: Gestor = {
  nome: '',
  email: '',
  cargo: '',
  departamentoId: ''
}

  constructor(

    private gestorService: GestorService,
    private departamentoService: DepartamentoService,
  ){}


  ngOnInit(): void {
    this.carregarGestor()
    this.carregarDepartamentos()
  
  }


  carregarGestor(): void{
    this.gestorService.getGestor().subscribe({
      next: dados => {
        console.log(dados)
        this.gestores.set(dados)

      }, error: error =>{
          console.log(error)
      }
    })
  }

    carregarDepartamentos(): void{
    this.departamentoService.getDepartamentos().subscribe({
      next: dados => {
        console.log(dados)
        this.departamento.set(dados)

      }, error: error =>{
          console.log(error)
      }
    })
  }

// Criar o post de gestores
  criarGestor(): void{


    this.gestorService.postCriarGestor(this.objParaEnviar).subscribe({
      next: itemCriado => {
        console.log(itemCriado)
        alert('Gestor criado')
        this.carregarGestor()
      },
      error: error => {
        console.log(error)
      }
    })
}

}
