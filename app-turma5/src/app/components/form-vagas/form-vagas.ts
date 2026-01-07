import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FormsModule, NgSelectOption } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { PedidoVaga } from '../../models/pedido-vaga';

import { VagasService } from '../../services/vagas-service';
import { GestorService } from '../../services/gestor-service';
import { Gestor } from '../../models/tipo-gestor';


@Component({
  selector: 'app-form-vagas',
  imports: [FormsModule],
  templateUrl: './form-vagas.html',
  styleUrl: './form-vagas.scss',
})
export class FormVagas implements OnInit{

  pedidoVagas: WritableSignal<PedidoVaga[]> = signal([])
  gestores: WritableSignal<Gestor[]> = signal([])

  // id: string | null = ''

criaVaga: PedidoVaga = {
    id: undefined,
    titulo: '',
    motivo: '',
    requisitos: [],
    quantidade: 1,
    aprovacao: 'Pendente',
    gestorId: '',
    dataSolicitacao: ''
}

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vagasService: VagasService,
    private gestorService: GestorService

  ){}

  ngOnInit(): void{

    const id = this.route.snapshot.paramMap.get('id');
    this.carregarGestor();

    if (id && id !== 'novaVaga') {
      this.carregarVagaPorId(id);
    }

  }

  //Carrega as informações na edição
carregarVagaPorId(id: string): void {
  this.vagasService.getPedidosVagasPorId(id).subscribe({
    next: (res: any) => {
      // se o backend encapsular dentro de { vaga: {...} }
      const vaga = res.vaga ? res.vaga : res;

      console.log('Vaga recebida:', vaga);

      // evita null ou undefined
       if (!vaga) {
          console.error('Vaga não encontrada');
          return;
        }

      // garante tipo correto de requisitos
        if (typeof vaga.requisitos === 'string') {
          vaga.requisitos = vaga.requisitos.split(',').map((r: string) => r.trim()).filter(Boolean);
        } else if (!Array.isArray(vaga.requisitos)) {
          vaga.requisitos = [];
        }
        
      this.criaVaga = vaga;
    },
    error: err => console.error('Erro ao carregar vaga:', err)
  });
}


  //Carrega gestores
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

  
  voltarParaLista(): void {
  this.router.navigate(['/lista-vagas']);
}

// Criar o post de vagas
  criarVaga(): void{

    if (this.criaVaga.dataSolicitacao) {
        const data = new Date(this.criaVaga.dataSolicitacao);
        // Adiciona o deslocamento do fuso horário local
        data.setMinutes(data.getMinutes() + data.getTimezoneOffset());
        this.criaVaga.dataSolicitacao = data.toISOString();
      }

      
    this.vagasService.postCriarVaga(this.criaVaga).subscribe({
        next: itemCriado => {
          console.log(itemCriado)
          alert('Vaga criada')
          this.voltarParaLista()

        },
        error: error => {
          console.log(error)
        }
      })

}


salvarVaga(): void {
  if (this.criaVaga.id) {
    // Editar vaga existente
    this.vagasService.putAtualizarVaga(this.criaVaga.id, this.criaVaga).subscribe({
      next: itemAtualizado => {
        alert('Vaga atualizada com sucesso!');
        this.voltarParaLista();
      },
      error: erro => console.error('Erro ao atualizar:', erro)
    });
  } else {
    // Criar nova vaga
    this.criarVaga();
  }
}


}
