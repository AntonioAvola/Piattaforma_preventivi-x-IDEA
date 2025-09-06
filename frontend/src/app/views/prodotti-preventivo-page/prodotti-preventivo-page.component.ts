import { Component, ElementRef, Input, OnInit, Renderer2, SimpleChanges, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CategoriaService } from 'src/app/services/categoria.service';
import { ProdottiService } from 'src/app/services/prodotti.service';
import { trigger, transition, style, animate } from '@angular/animations';
import { CategoriaServiceService } from 'src/app/services/categoria-service.service';
import { ServizioService } from 'src/app/services/servizio.service';

@Component({
  selector: 'app-prodotti-preventivo-page',
  templateUrl: './prodotti-preventivo-page.component.html',
  styleUrls: ['./prodotti-preventivo-page.component.css'],
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class ProdottiPreventivoPageComponent implements OnInit {
  prodotti: any[] = [];
  categorie: any[] = [];
  CategorieServizi: any[] = [];
  Servizi: any[] = [];
  isSidenavOpen: boolean = false;
  idCategoriaSelezionata: string = "1";
  selectedProduct : any;
  selectedService : any;
  quantita : any = 1;
  HH_ore : any = 0;
  HH_Uomo : any = 0;
  Consuntivo_ore : any = 0;
  Consuntivo_Mat : any = 0;
  nomeCategoriaSelezionata: string = '';
  noProductMessageString : string = '';
  isServizio: boolean = false;

  TipologiaSelezionata = 'Materiali';

  private clickListener: (() => void) | null = null;
  
  filterDescrizione: string = '';
  filterPrezzo: number | null = null;
  filteredProdotti: any[] = [];
  filteredServizi: any[] = [];  

  isDataLoaded: boolean = false;

  isDeleting: boolean = false;


  showNotification: boolean = false;
  message: string = '';
  type: 'error' | 'success' | 'warning' | 'info' = 'info';

  @Input() preventivoID : any;
  @ViewChild('sidenav', { static: true }) sidenav!: ElementRef;

  dropDownStates: { [key: string]: boolean } = {
    'Servizi': false,
    'Prodotti': false,
  };

  constructor(private prodottiService: ProdottiService, private categoriaService: CategoriaService, 
    private route : ActivatedRoute, private serviziCategoria : CategoriaServiceService, private ServizioService : ServizioService,
  private router : Router, private render: Renderer2) {}

  ngOnInit(): void {
    this.preventivoID= this.route.snapshot.paramMap.get('id') || '';
    this.caricaProdotti(this.idCategoriaSelezionata);
    this.caricaServizi(this.idCategoriaSelezionata);
    this.caricaCategorie();
    this.caricaCategorieServizi();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['preventivoId'] && this.preventivoID) {
      this.caricaProdotti(this.preventivoID);
    }
  }

  caricaProdotti(id_categoria: string) {
    this.prodottiService.getProdotti(id_categoria).subscribe(
      (data) => {
        this.prodotti = data;
        if(data.length === 0){
          this.noProductMessageString = "Nessun prodotto disponibile";
        }else{
          this.noProductMessageString = "";
        }
      this.isDataLoaded = true;
      this.applyFilters();
      },
      (error) => {
        console.log("Errore durante il caricamento dei prodotti", error);
        this.noProductMessageString = "Errore durante il caricamento dei prodotti";
      }
    );
  }

  caricaServizi(id_categoria: string) {
    this.ServizioService.getServiziDaCategoria(parseInt(id_categoria)).subscribe(
      (data) => {
        this.Servizi = data;
        if(data.length === 0){
          this.noProductMessageString = "Nessun servizio disponibile";
        }else{
          this.noProductMessageString = "";
          this.isDataLoaded = true;
          this.applyFilters();
        }
      },
      (error) => {
        console.error("Errore durante il caricamento dei servizi", error);
        this.noProductMessageString = "Errore durante il caricamento dei servizi";
      }
    );
  }

  caricaCategorie() {
    this.categoriaService.getCategorie().subscribe(
      (data) => {
        this.categorie = data;

        if(this.categorie.length > 0){
          this.idCategoriaSelezionata = this.categorie[0].id_categoria;
          this.nomeCategoriaSelezionata = this.categorie[0].nome_categoria;
          this.caricaProdotti(this.idCategoriaSelezionata);
        }
      },
      (error) => {
        console.log("Errore durante il caricamento delle categorie", error);
      }
    );
  }


  caricaCategorieServizi() {
    this.serviziCategoria.getCategorieServizi().subscribe(
      (data) => {
        this.CategorieServizi = data;
      },
      (error) => {
        console.error("Errore durante il caricamento delle categorie di servizi", error);
      }
    );
  }

  selezionaCategoria(id_categoria: string) {
    this.isServizio = false;
    this.idCategoriaSelezionata = id_categoria;
    this.nomeCategoriaSelezionata = this.categorie.find(categoria => categoria.id_categoria === id_categoria)?.nome_categoria || '';
    this.prodotti = [];
    this.filteredProdotti = [];
    this.noProductMessageString = '';
    this.caricaProdotti(id_categoria);
    this.isSidenavOpen = false;
    this.filterDescrizione = '';
    this.filterPrezzo = null;
    this.TipologiaSelezionata = 'Materiali';
    this.resetDropDownStates();
  }

  selezionaCategoriaServizi(id_categoria: string) {
    this.isServizio = true;
    this.idCategoriaSelezionata = id_categoria;
    this.Servizi = [];
    this.filteredServizi = [];
    const categoriaSelezionata = this.CategorieServizi.find(categoria => categoria.id_categoria_servizio === id_categoria)?.nome_categoria_servizio || '';
    if(this.nomeCategoriaSelezionata){
      this.nomeCategoriaSelezionata = categoriaSelezionata
    }
    this.prodotti = [];
    this.noProductMessageString = '';
    this.caricaServizi(id_categoria);
    this.isSidenavOpen = false;
    this.filterDescrizione = '';
    this.filterPrezzo = null;
    this.TipologiaSelezionata = 'Servizi';
    this.resetDropDownStates();
  }

  toggleSidenav() {
    this.isSidenavOpen = !this.isSidenavOpen;

    if (this.isSidenavOpen) {
      this.addDocumentClickListener();
    } else {
      this.resetDropDownStates(); 
      this.removeDocumentClickListener();
    }
  }

  toggleDropDown(key: string) {
    this.dropDownStates[key] = !this.dropDownStates[key];
  }

  apriDettaglioProdotto(prodotto: any) {
    this.selectedProduct = prodotto;
    this.quantita = prodotto.quantita ? Number(prodotto.quantita) : 1;
    console.log("Prodotto selezionato:", this.selectedProduct);
  }

  apriDettaglioServizio(servizio: any) {
    this.selectedService = servizio;
    console.log("Servizio selezionato:", this.selectedService);
  }

  aggiungiProdottoAlPreventivo(){
    if (this.preventivoID && this.selectedProduct) {
        const prodottoAggiunto = {
            preventivo_id: this.preventivoID,
            prodotto_id: this.selectedProduct.id_prodotto.toString(),
            quantita: this.quantita,
            HH_ore : this.HH_ore,
            Consuntivo_ore : this.Consuntivo_ore,
            Consuntivo_Mat : this.Consuntivo_Mat
        };
        console.log("consuntivo materiali", this.Consuntivo_Mat);
        console.log("Prodotto da aggiungere al preventivo:", this.selectedProduct);
        this.prodottiService.addProdottoAlPreventivo(
            prodottoAggiunto.preventivo_id,
            prodottoAggiunto.prodotto_id,
            prodottoAggiunto.quantita,
            prodottoAggiunto.HH_ore,
            prodottoAggiunto.Consuntivo_ore,
            prodottoAggiunto.Consuntivo_Mat
        ).subscribe(
            response => {
                console.log("Prodotto aggiunto al preventivo con successo:", response);
                this.selectedProduct = null;
                this.quantita = 1;
                this.Consuntivo_Mat = 0;
                this.showNotification = true;
                this.type = 'success';
                this.message = 'Prodotto aggiunto al preventivo';
            },
            error => {
                console.error("Errore durante l'aggiunta del prodotto al preventivo:", error);
                this.showNotification = true;
                this.type = 'error';
                this.message = 'Errore durante l\'aggiunta del prodotto';
            }
        );
    } else {
        console.error("preventivoID o selectedProduct non disponibili");
    }
    this.showNotification = false;
  }

  aggiungiServizioAlPreventivo(){
    if (this.preventivoID && this.selectedService) {
      const servizio = {
        preventivo_id : this.preventivoID,
        servizio_id: this.selectedService.id_servizio,
        nome_servizio: this.selectedService.nome_servizio,
        costoUnitario: this.selectedService.costoUnitario,
        idCategoriaServizio: this.selectedService.idCategoriaServizio,
        HH_Uomo : this.HH_ore,
        Consuntivo_ore : this.Consuntivo_ore,
      };
      console.log("Servizio da aggiungere al preventivo:", servizio);
      console.log("Preventivo ID:", this.preventivoID);
      console.log("dettaglio", this.selectedService);

      this.ServizioService.addServizioToPreventivo(servizio).subscribe(
        response => {
          console.log("Servizio aggiunto al preventivo con successo:", response);
          this.selectedService = null; 
          this.HH_ore = 0;
          this.Consuntivo_ore = 0;
          this.showNotification = true;
          this.type = 'success';
          this.message = 'Servizio aggiunto al preventivo';
        },
        error => {
          console.error("Errore durante l'aggiunta del servizio al preventivo:", error);
          this.showNotification = true;
          this.type = 'error';
          this.message = 'Errore durante l\'aggiunta del servizio';
        }
      );
    } else {
      console.error("preventivoID o selectedService non disponibili");
    }
    this.showNotification = false;
  }
  

  annulla(){
    this.selectedProduct = null;
    this.quantita = 1;
    this.HH_ore = 0;
    this.Consuntivo_ore = 0;
    this.Consuntivo_Mat = 0;
  }

  eliminaProdotto(id_prodotto: string, event : MouseEvent) {
    event.stopPropagation();
    if (confirm('Sei sicuro di voler eliminare questo prodotto?')) {
      this.prodottiService.eliminaProdotto(id_prodotto).subscribe(
        response => {
          console.log("Prodotto eliminato con successo:", response);
          this.caricaProdotti(this.idCategoriaSelezionata);
        },
        error => {
          console.error("Errore durante l'eliminazione del prodotto:", error);
        }
      );
    }
  }

incrementaQuantita(){
  this.quantita++;
  if(this.selectedProduct){
    this.selectedProduct.quantita = this.quantita;
  }
}

decrementaQuantita(){
  if(this.quantita > 1){
    this.quantita--;
    if(this.selectedProduct){
      this.selectedProduct.quantita = this.quantita;
    }
  }
}

goToRiepilogo(){
  this.router.navigate(['/riepilogo', this.preventivoID]);
}

onQuantitaChange(event: any): void {
  const value = Number(event);
  if (value >= 1) {
    this.quantita = value;
  } else {
    this.quantita = 1; 
  }
}

onConsuntivoMatChange(event: any): void {
  const value = Number(event);
  if (value >= 0) {
    this.Consuntivo_Mat = value;
  } else {
    this.Consuntivo_Mat = 0; 
  }
}

onHHChange(event: any): void {
  const value = Number(event);
  if (value >= 0) {
    this.HH_ore = value;
  } else {
    this.HH_ore = 0; 
  }
}

onConsuntivoOreChange(event: any): void {
  const value = Number(event);
  if (value >= 0) {
    this.Consuntivo_ore = value;
  } else {
    this.Consuntivo_ore = 0; 
  }
}

incrementaConsuntivoMat(){
  this.Consuntivo_Mat++;
  if(this.selectedProduct){
    this.selectedProduct.Consuntivo_Mat = this.Consuntivo_Mat;
  }
}

decrementaConsuntivoMat(){
  if(this.Consuntivo_Mat > 0){
    this.Consuntivo_Mat--;
    if(this.selectedProduct){
      this.selectedProduct.Consuntivo_Mat = this.Consuntivo_Mat;
    }
  }
}

incrementaHH(){
  this.HH_ore++;
  if(this.selectedProduct){
    this.selectedProduct.HH_ore = this.HH_ore;
  }
}

decrementaHH(){
  if(this.HH_ore > 0){
    this.HH_ore--;
    if(this.selectedProduct){
      this.selectedProduct.HH_ore = this.HH_ore;
    }
  }
}

decrementaConsuntivoOre(){
  if(this.Consuntivo_ore > 0){
    this.Consuntivo_ore--;
    if(this.selectedProduct){
      this.selectedProduct.Consuntivo_ore = this.Consuntivo_ore;
    }
  }
}

incrementaConsuntivoOre(){
  this.Consuntivo_ore++;
  if(this.selectedProduct){
    this.selectedProduct.Consuntivo_ore = this.Consuntivo_ore;
  }
}

goToHome() {
  this.router.navigate(['/home']);
}

applyFilters(){
  if(!this.isDataLoaded) return;

  if (this.isServizio) {
    this.filteredServizi = this.Servizi.filter(servizio => {
      const nomeServizioMatch = servizio.nome_servizio && servizio.nome_servizio.toLowerCase().includes(this.filterDescrizione.toLowerCase());
      const costoUnitarioMatch = this.filterPrezzo ? servizio.costoUnitario <= this.filterPrezzo : true;
      return nomeServizioMatch && costoUnitarioMatch;
    });
  } else {
    this.filteredProdotti = this.prodotti.filter(prodotto => {
      const descrizioneMatch = prodotto.descrizione_prodotto && prodotto.descrizione_prodotto.toLowerCase().includes(this.filterDescrizione.toLowerCase());
      const prezzoMatch = this.filterPrezzo ? prodotto.prezzo <= this.filterPrezzo : true;
      return descrizioneMatch && prezzoMatch;
    });
  }
}


private resetDropDownStates() {
  for (const key in this.dropDownStates) {
    this.dropDownStates[key] = false;
  }
}

private addDocumentClickListener() {
  this.clickListener = this.render.listen('document', 'click', (event: Event) => {
    const target = event.target as Node;
    if (
      !this.sidenav.nativeElement.contains(target) && 
      !(target as HTMLElement).classList.contains('openbtn')
    ) {
      this.resetDropDownStates();
      this.isSidenavOpen = false;
    }
  });
}


private removeDocumentClickListener() {
  if(this.clickListener) {
    this.clickListener();
    this.clickListener = null;
  }
}
}
