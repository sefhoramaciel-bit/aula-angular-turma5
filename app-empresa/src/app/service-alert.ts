import { Injectable } from '@angular/core';
import Swal, {SweetAlertResult} from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class ServiceAlert {

confirmDelete(title = 'Confirma exclusão?', text = 'Esta ação não pode ser desfeita.') {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, excluir',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ED145B',
      reverseButtons: true
    }) as Promise<SweetAlertResult>;
  }

  success(message = 'Operação realizada com sucesso!') {
    Swal.fire({ icon: 'success', title: 'Sucesso', text: message, confirmButtonColor: '#ED145B' });
  }

  error(message = 'Ocorreu um erro') {
    Swal.fire({ icon: 'error', title: 'Erro', text: message, confirmButtonColor: '#ED145B' });
  }

  info(message = '', title = '') {
    Swal.fire({ icon: 'info', title: title || 'Informação', text: message, confirmButtonColor: '#ED145B' });
  }}
