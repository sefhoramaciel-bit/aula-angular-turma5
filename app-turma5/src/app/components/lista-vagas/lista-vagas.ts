import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

// import { Pessoas } from '../../models/pessoas';

import { VagasService } from '../../services/vagas-service';
import { GestorService } from '../../services/gestor-service';

import { PedidoVaga } from '../../models/pedido-vaga';
import { Gestor } from '../../models/tipo-gestor';

@Component({
  selector: 'app-lista-vagas',
  imports: [FormsModule, RouterLink],
  templateUrl: './lista-vagas.html',
  styleUrl: './lista-vagas.scss',
})

export class ListaVagas implements OnInit {

 
  contador: WritableSignal<number> = signal(0);

  nomes: string[] = ['Sefhora', 'Kaliana']

  pedidoVagas: WritableSignal<PedidoVaga[]> = signal([])

  gestor: WritableSignal<Gestor[]> = signal([])



  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vagasService: VagasService,
    private gestorService: GestorService
    ) {}


  ngOnInit(): void {
    this.carregarPedidos();
    this.carregarGestor();
  }


  add():void {
    this.contador.update(v => v +1)
  }


  carregarPedidos(): void{
    this.vagasService.getPedidosVagas().subscribe({
      next: data => {
        console.log(data)
        this.pedidoVagas.set(data)

      }, error: error =>{
          console.log(error)
      }
    })
  }

  carregarGestor(): void{
    this.gestorService.getGestor().subscribe({
      next: dados => {
        console.log(dados)
        this.gestor.set(dados)

      }, error: error =>{
          console.log(error)
      }
    })
  }

  converteData(iso: string): string{
    let d = new Date(iso)
    return  d.toLocaleDateString('pt-br')
  }

  voltaClasseStatus(status: string): string{
    switch(status){
      case 'Aprovado':
        return 'verde'
      case 'Pendente':
        return 'amarelo'
      case 'Reprovado':
        return 'vermelho'
      default:
        return ''
    }
  }
//   private http = inject(HttpClient)

//   pessoas: Pessoas [] = []

//   ngOnInit(){
//     this.http.get<Pessoas[]>('http://localhost:3000/pessoas')
//  .subscribe({
//  next: (dadosPessoas) => this.pessoas = dadosPessoas,
//  error: (err) => console.error('Erro:', err)
//  });

  // }

  //função para deletar vagas
  deletarVagas(id: string | undefined): void{
    if(!id)  {
      alert('Vaga não encontrada!')
      return
    } else {

      this.vagasService.deletePedidosVagas(id).subscribe({
        next: dados => {
          console.log(dados)
        
        }, error: error =>{
            console.log(error)
        }
    })

    }
  }




}
