import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as e from 'cors';
import { CategoriaService } from 'src/app/services/categoria.service';
import { ProdottiService } from 'src/app/services/prodotti.service';

@Component({
  selector: 'app-card-aggiungi-prodotto',
  templateUrl: './card-aggiungi-prodotto.component.html',
  styleUrls: ['./card-aggiungi-prodotto.component.css']
})
export class CardAggiungiProdottoComponent implements OnInit {

  codiceProdotto: string = '';
  descrizioneProdotto: string = '';
  categoriaSelezionata: string = '';
  produttore: string = '';
  fornitore1: string = '';
  fornitore2: string = '';
  fornitore3: string = '';
  prezzo: number | null = null;
  
  
  aggiunta1: string = '';
  aggiunta2: string = '';
  aggiunta3: string = '';
  aggiunta4: string = '';
  aggiunta5: string = '';
  id_prodotto: number | null = null;

  categorie: any[] = []; 


  @Input() prodotto: any;
  @Input() isUpdate: boolean = false;  
  @Output() closeCard: EventEmitter<void> = new EventEmitter();
  @Output() updatedProdotto: EventEmitter<any> = new EventEmitter();
  @Output() notificaAggiunta: EventEmitter<{ esito: string, messaggio: string, type: string}> = new EventEmitter();

  constructor(private categoriaService : CategoriaService, private prodottoService : ProdottiService) { }

  ngOnInit(): void {
    console.log('Prodotto:', this.prodotto);
    this.tutteLeCategorie();

    if (this.isUpdate && this.prodotto) {
      this.categoriaSelezionata = this.prodotto.id_categoria;
      this.codiceProdotto = this.prodotto.codice_prodotto;
      this.descrizioneProdotto = this.prodotto.descrizione_prodotto;
      this.produttore = this.prodotto.Produttore;
      this.fornitore1 = this.prodotto.fornitore1;
      this.fornitore2 = this.prodotto.fornitore2;
      this.fornitore3 = this.prodotto.fornitore3;
      this.prezzo = this.prodotto.prezzo;
      this.aggiunta1 = this.prodotto.aggiunta1;
      this.aggiunta2 = this.prodotto.aggiunta2;
      this.aggiunta3 = this.prodotto.aggiunta3;
      this.aggiunta4 = this.prodotto.aggiunta4;
      this.aggiunta5 = this.prodotto.aggiunta5;
    }
  }

  tutteLeCategorie() {
    this.categoriaService.getCategorie().subscribe(
      (data) => {
        this.categorie = data; 
      },
      (error) => {
        console.error('Errore durante il recupero delle categorie:', error);
      }
    );
  
  }

  conferma(){
    if(!this.codiceProdotto || !this.categoriaSelezionata || this.prezzo === null){
      console.error('Compila tutti i campi');
      this.notificaAggiunta.emit({ esito: 'error', messaggio: 'Errore', type: 'warning'});
      return;
    }

    const prodotto = {
      codice_prodotto: this.codiceProdotto, 
      descrizione_prodotto: this.descrizioneProdotto, 
      Produttore: this.produttore, 
      fornitore1: this.fornitore1, 
      fornitore2: this.fornitore2, 
      fornitore3: this.fornitore3, 
      prezzo: this.prezzo, 
      aggiunta1: this.aggiunta1, 
      aggiunta2: this.aggiunta2, 
      aggiunta3: this.aggiunta3, 
      aggiunta4: this.aggiunta4, 
      aggiunta5: this.aggiunta5, 
      id_categoria: this.categoriaSelezionata,
  };

  console.log('Prodotto da aggiungere:', prodotto);

  if(this.isUpdate){
    this.updatedProdotto.emit(prodotto);
    this.closeCard.emit();
  }else{
    this.prodottoService.addProdottoAllaCategoria(prodotto).subscribe(response => {
      console.log('Prodotto aggiunto con successo:', response);
      this.resetForm();
      this.notificaAggiunta.emit({ esito: 'success', messaggio: 'Prodotto aggiunto', type: 'success'});
      this.closeCard.emit();
  }, error => {
      console.error('Errore durante l\'aggiunta del prodotto:', error);
  });
  }
  
  }


  onAnnulla() {
    this.resetForm();
    this.closeCard.emit();
  }

  resetForm() {
    this.codiceProdotto = '';
    this.descrizioneProdotto = '';
    this.categoriaSelezionata = '';
    this.produttore = '';
    this.fornitore1 = '';
    this.fornitore2 = '';
    this.fornitore3 = '';
    this.prezzo = null;
    this.aggiunta1 = '';
    this.aggiunta2 = '';
    this.aggiunta3 = '';
    this.aggiunta4 = '';
    this.aggiunta5 = '';
  }
}
