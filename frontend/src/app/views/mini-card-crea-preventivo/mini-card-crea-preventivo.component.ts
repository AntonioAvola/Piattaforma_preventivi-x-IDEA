import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PreventiviService } from '../../services/preventivi.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-mini-card-crea-preventivo',
  templateUrl: './mini-card-crea-preventivo.component.html',
  styleUrls: ['./mini-card-crea-preventivo.component.css']
})
export class MiniCardCreaPreventivoComponent {
  @Input() title: string = 'Crea un nuovo preventivo';
  @Input() showNome: boolean = true;
  @Input() showCategoriaNome: boolean = false;
  @Input() showCategoriaDescrizione: boolean = false;
  @Input() modalType: 'categoria' | 'preventivo' | null = null;

  preventivoNome: string = '';
  categoriaDescrizione: string = ''; 
  message: string = '';
  categoriaNome: string = '';
  categoriaTipo: string = 'Prodotto';

 

  @Output() conferma: EventEmitter<{
    tipo: string;
    nome?: string;
    nome_categoria?: string; 
    descrizione_categoria?: string; 
    categoriaTipo?: string;
  }> = new EventEmitter();

  @Output() chiudi: EventEmitter<void> = new EventEmitter();
  @Output() notificaAggiunta: EventEmitter<{ esito: string, messaggio: string, type: string}> = new EventEmitter(); 

  constructor(private preventivoService: PreventiviService, private router: Router) {}

  onAnnulla() {
    this.preventivoNome = '';
  }

  openModal(type: 'categoria' | 'preventivo') {
    this.modalType = type;
    this.resetForm(); 
  }
  

  onConferma() {
    this.message = '';
    this.clearErrorStyles();
  
    if (this.modalType === 'preventivo') {
      if (!this.preventivoNome || this.preventivoNome.trim().length === 0) {
        this.message = 'Il campo Nome Preventivo deve essere compilato.';
        this.applyError('nomePreventivo');
        this.notificaAggiunta.emit({ esito: 'error', messaggio: 'Errore', type: 'warning'});
        return;
      }
      this.conferma.emit({ tipo: 'preventivo', nome: this.preventivoNome });
      this.notificaAggiunta.emit({ esito: 'success', messaggio: 'Preventivo creato con successo', type: 'success'});
      this.chiudi.emit();
  
    } else if (this.modalType === 'categoria') {
      if (!this.categoriaTipo) {
        this.message = 'Devi selezionare un tipo di categoria.';
        this.notificaAggiunta.emit({ esito: 'error', messaggio: 'Seleziona una categoria', type: 'warning'});
        return;
      }
  
      if (!this.categoriaNome || this.categoriaNome.trim().length === 0) {
        this.message = 'Il campo Nome Categoria deve essere compilato.';
        this.notificaAggiunta.emit({ esito: 'error', messaggio: 'Compila i campi richiesti', type: 'warning'});
        this.applyError('nomeCategoria');
        return;
      }

      this.conferma.emit({
        tipo: 'categoria',
        nome_categoria: this.categoriaNome,
        descrizione_categoria: this.categoriaDescrizione || '',
        categoriaTipo: this.categoriaTipo
      });
      this.notificaAggiunta.emit({ esito: 'success', messaggio: 'Categoria creata con successo', type: 'success'});
      this.chiudi.emit();
  
    } else {
      this.message = 'Errore: non è stato specificato il tipo di operazione.';
    }
  }
  

  onCategoriaTipoChange() {
    console.log('Tipo categoria selezionato:', this.categoriaTipo);
  }
  
  
  applyError(inputId: string) {
    const inputElement = document.getElementById(inputId);
    if (inputElement) {
      inputElement.classList.add('error', 'shake');
      setTimeout(() => {
        inputElement.classList.remove('shake');
      }, 300);
    }
  }
  
  
  clearErrorStyles() {
    document.getElementById('nomePreventivo')?.classList.remove('error');
    document.getElementById('nomeCategoria')?.classList.remove('error');
  }

  resetForm() {
    this.preventivoNome = '';
    this.categoriaTipo = '';
    this.categoriaNome = '';
    this.categoriaDescrizione = '';
    this.message = '';
    this.clearErrorStyles();
  }
  
  
}
