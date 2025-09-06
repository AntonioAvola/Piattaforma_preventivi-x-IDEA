import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CategoriaServiceService } from 'src/app/services/categoria-service.service';
import { ServizioService } from 'src/app/services/servizio.service';

@Component({
  selector: 'app-card-aggiungi-servizio',
  templateUrl: './card-aggiungi-servizio.component.html',
  styleUrls: ['./card-aggiungi-servizio.component.css']
})
export class CardAggiungiServizioComponent implements OnInit {

  CodiceSerivizio: string = '';
  DescrizioneServizio: string = '';
  nomeServizio: string = '';
  prezzo: number | null = null;

  categoriaSelezionata: string = '';

  categorie: any[] = [];

  @Input() servizio: any;

  @Output() closeCard: EventEmitter<void> = new EventEmitter();
  @Output() notificaAggiunta: EventEmitter<{ esito: string, messaggio: string, type: string}> = new EventEmitter();

  @Input() isUpdate: boolean = false; 
  @Output() updatedServizio: EventEmitter<any> = new EventEmitter();

  constructor(private categorieServizi : CategoriaServiceService, private service : ServizioService) { }


  ngOnInit(): void {
      this.tutteLeCategorie();
      console.log('Servizio:', this.servizio);
      if(this.isUpdate && this.servizio){
        this.CodiceSerivizio = this.servizio.codice_servizio;
        this.DescrizioneServizio = this.servizio.descrizione_servizio;
        this.nomeServizio = this.servizio.nome_servizio;
        this.prezzo = this.servizio.costoUnitario;
        this.categoriaSelezionata = this.servizio.idCategoriaServizio;
      }
  }


  tutteLeCategorie() {
    this.categorieServizi.getCategorieServizi().subscribe(
      (data) => {
        this.categorie = data; 
      },
      (error) => {
        console.error('Errore durante il recupero delle categorie:', error);
      }
    );
  }

  conferma() {
    if (!this.categoriaSelezionata || !this.nomeServizio || this.prezzo === null) {
      console.error('Compila tutti i campi');
      this.notificaAggiunta.emit({ esito: 'error', messaggio: 'Errore', type: 'warning'});
      return;
    }
  
    const servizio = {
      nome_servizio: this.nomeServizio,
      descrizione_servizio: this.DescrizioneServizio,
      costoUnitario: this.prezzo,
      idCategoriaServizio: this.categoriaSelezionata 
    };
  
    if(this.isUpdate){
      this.updatedServizio.emit(servizio);
      this.closeCard.emit();
    }else{
      this.service.createServizio(servizio).subscribe(
        (data) => {
          console.log('Servizio creato con successo:', data);
          this.resetForm();
          this.notificaAggiunta.emit({ esito: 'success', messaggio: 'Servizio aggiunto', type: 'success'});
          this.closeCard.emit();
        },
        (error) => {
          console.error('Errore durante la creazione del servizio:', error);
          
        }
      );
    }
  }
  

  resetForm(){
    this.categoriaSelezionata = '';
    this.DescrizioneServizio = '';
    this.categoriaSelezionata = '';
    this.prezzo = null;
  }

  onAnnulla(){
    this.resetForm();
    this.closeCard.emit();
  }
}
