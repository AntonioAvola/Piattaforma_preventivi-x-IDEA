import { animate, style, transition, trigger } from '@angular/animations';
import { ChangeDetectorRef, Component, ElementRef, Input, OnInit, Renderer2, SimpleChanges, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import * as e from 'cors';
import { CategoriaServiceService } from 'src/app/services/categoria-service.service';
import { CategoriaService } from 'src/app/services/categoria.service';
import { ProdottiService } from 'src/app/services/prodotti.service';
import { ServizioService } from 'src/app/services/servizio.service';

@Component({
  selector: 'app-catalogo-prodotti',
  templateUrl: './catalogo-prodotti.component.html',
  styleUrls: ['./catalogo-prodotti.component.css'],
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
export class CatalogoProdottiComponent implements OnInit {
  prodottoForm: FormGroup = this.fb.group({});
  prodotti: any[] = [];
  categorie: any[] = [];
  CategorieServizi: any[] = [];
  Servizi: any[] = [];

  filterDescrizione: string = '';
  filterPrezzo: number | null = null;
  filteredProdotti: any[] = [];
  filteredServizi: any[] = [];  

  isSidenavOpen: boolean = false;
  showConfirm : boolean = false;
  private clickListener: (() => void) | null = null;
  idCategoriaSelezionata: string = "1";
  selectedService : any;
  quantita : any = 1;
  HH_ore : any = 0;
  Consuntivo_ore : any = 0;
  Consuntivo_Mat : any = 0;
  nomeCategoriaSelezionata: string = '';
  noProductMessageString : string = '';
  isServizio: boolean = false;

  isDeleting: boolean = false;

  isDataLoaded: boolean = false;

  isUpdate: boolean = false;

  isServizioUpdate: boolean = false;

  TipologiaSelezionata = 'Materiali';

  codiceProdotto: string = '';
  descrizioneProdotto: string = '';
  categoriaSelezionata: string = '';
  produttore: string = '';
  fornitore1: string = '';
  fornitore2: string = '';
  fornitore3: string = '';
  prezzo: number = 0;
  aggiunta1: string = '';
  aggiunta2: string = '';
  aggiunta3: string = '';
  aggiunta4: string = '';
  aggiunta5: string = '';
  id_prodotto: number | null = null;

  selectedProduct: any;


  showNotification: boolean = false;
  message: string = '';
  type: 'error' | 'success' | 'warning' | 'info' = 'info';

  @Input() preventivoID : any;
  @Input() prodotto : any;
  @Input() servizio : any;
  @ViewChild('sidenav', { static: true }) sidenav!: ElementRef;

  dropDownStates: { [key: string]: boolean } = {
    'Servizi': false,
    'Prodotti': false,
  };

  constructor(private prodottiService: ProdottiService, private categoriaService: CategoriaService, 
    private route : ActivatedRoute, private serviziCategoria : CategoriaServiceService, private ServizioService : ServizioService,
    private routes : Router,
    private render: Renderer2, private fb: FormBuilder, private cdr : ChangeDetectorRef) {  }

    ngOnInit(): void {
      this.preventivoID = this.route.snapshot.paramMap.get('id') || '';
      this.caricaProdotti(this.idCategoriaSelezionata);
      this.caricaServizi(this.idCategoriaSelezionata);
      this.caricaCategorie();
      this.caricaCategorieServizi();
      console.log('Prodotto in ngOnInit:', this.prodotto);
      if (this.prodotto) {
        console.log('ID Prodotto in ngOnInit:', this.prodotto.id_prodotto);
      }
    }
  
    ngOnChanges(changes: SimpleChanges): void {
      if (changes['preventivoId'] && this.preventivoID) {
        this.caricaProdotti(this.preventivoID);
      }

      if (changes['prodotto'] && this.prodotto) {
        this.id_prodotto = this.prodotto.id_prodotto; // Assicurati che l'ID sia presente
      }
    }

    ngOnDestroy(): void {
      this.removeDocumentClickListener(); // Rimuovi il listener al momento della distruzione del componente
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

    modificaProdotto(prodotto: any) {
      this.isUpdate = true;
      this.prodotto = prodotto;

      if (this.isUpdate && this.prodotto) {
        this.prodottoForm.patchValue({
          codiceProdotto: this.prodotto.codice_prodotto,
          descrizioneProdotto: this.prodotto.descrizione_prodotto,
          categoriaSelezionata: this.prodotto.id_categoria,
          produttore: this.prodotto.Produttore,
          fornitore1: this.prodotto.fornitore1,
          fornitore2: this.prodotto.fornitore2,
          fornitore3: this.prodotto.fornitore3,
          prezzo: this.prodotto.prezzo,
          aggiunta1: this.prodotto.aggiunta1,
          aggiunta2: this.prodotto.aggiunta2,
          aggiunta3: this.prodotto.aggiunta3,
          aggiunta4: this.prodotto.aggiunta4,
          aggiunta5: this.prodotto.aggiunta5
        });
      }else{
        console.log("prodotto undefined o null");
      }
      
      this.prodottoForm.patchValue(prodotto);
    }

    closeCard() {
      console.log("chiudo la card di aggiornamento");
      this.isUpdate = false;  
      this.prodotto = null;  
      this.cdr.detectChanges();
    }

    closeServiceCard(){
      console.log("chiudo la card di aggiornamento");
      this.isServizioUpdate = false;  
      this.servizio = null;  
      this.cdr.detectChanges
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
            this.showNotification = true;
            this.message = 'Errore durante l\'eliminazione del prodotto';
            this.type = 'error';
          }
        );
      }
    }

    eliminaServizio(id_servizio: string, event : MouseEvent) {
      event.stopPropagation();
      if (confirm('Sei sicuro di voler eliminare questo servizio?')) {
        this.ServizioService.eliminaServizio(id_servizio).subscribe(
          response => {
            console.log("Servizio eliminato con successo:", response);
            this.caricaServizi(this.idCategoriaSelezionata);
          },
          error => {
            console.error("Errore durante l'eliminazione del servizio:", error);
            this.showNotification = true;
            this.message = 'Errore durante l\'eliminazione del servizio';
            this.type = 'error';
          }
        );
      }
    }

    toggleConfirm(product : any){
      this.showConfirm = !this.showConfirm;
      this.selectedProduct = product
    }

    toggleServiceConfirm(servizio : any){
      this.showConfirm = !this.showConfirm;
      this.selectedService = servizio
    }

    onConfirm(){
      this.showConfirm = false;
      this.message = '';
      if(this.selectedService){
        this.ServizioService.eliminaServizio(this.selectedService.id_servizio).subscribe(
          response => {
            console.log("Servizio eliminato con successo:", response);
            this.caricaServizi(this.idCategoriaSelezionata);
            this.showConfirm = false;
            this.showNotification = true;
            this.message = 'Servizio eliminato';
            this.type = 'success';
          },
          error => {
            console.error("Errore durante l'eliminazione del servizio:", error);
            this.showNotification = true;
            this.message = 'Errore durante l\'eliminazione del servizio';
            this.type = 'error';
          }
        )
        this.showNotification = false;
      }else if(this.selectedProduct){
        this.prodottiService.eliminaProdotto(this.selectedProduct.id_prodotto).subscribe(
          response => {
            console.log("Prodotto eliminato con successo:", response);
            this.caricaProdotti(this.idCategoriaSelezionata);
            this.showConfirm = false;
            this.showNotification = true;
            this.message = 'Prodotto eliminato';
            this.type = 'success';
          },
          error => {
            console.error("Errore durante l'eliminazione del prodotto:", error);
            this.showNotification = true;
            this.message = 'Errore durante l\'eliminazione del prodotto';
            this.type = 'error';
          }
        )
        this.showNotification = false;
      }
    }

    onCancel(){
      this.showConfirm = false;
      this.selectedProduct = null;
    }

    applyFilters(){
      if(!this.isDataLoaded) return;

      if (this.isServizio) {
        // Filtra i servizi
        this.filteredServizi = this.Servizi.filter(servizio => {
          const nomeServizioMatch = servizio.nome_servizio && servizio.nome_servizio.toLowerCase().includes(this.filterDescrizione.toLowerCase());
          const costoUnitarioMatch = this.filterPrezzo ? servizio.costoUnitario <= this.filterPrezzo : true;
          return nomeServizioMatch && costoUnitarioMatch;
        });
      } else {
        // Filtra i materiali
        this.filteredProdotti = this.prodotti.filter(prodotto => {
          const descrizioneMatch = prodotto.descrizione_prodotto && prodotto.descrizione_prodotto.toLowerCase().includes(this.filterDescrizione.toLowerCase());
          const prezzoMatch = this.filterPrezzo ? prodotto.prezzo <= this.filterPrezzo : true;
          return descrizioneMatch && prezzoMatch;
        });
      }
    }


    goToHome(){
      this.routes.navigate(['/home']);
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

    private resetDropDownStates() {
      for (const key in this.dropDownStates) {
        this.dropDownStates[key] = false;
      }
    }

    onProductUpdate(prodotto : any) {
      const idProdotto = this.prodotto.id_prodotto;
      console.log("idProdotto", idProdotto);
    
      if (idProdotto) {
        this.prodottiService.updateMateriale(idProdotto, prodotto).subscribe(
          (response) => {
            console.log("Prodotto aggiornato con successo", response);
            this.caricaProdotti(this.idCategoriaSelezionata); // Ricarica i prodotti
            this.showNotification = true;
            this.message = 'Prodotto aggiornato';
            this.type = 'success';
          },
          (error) => {
            console.error("Errore durante l'aggiornamento del prodotto", error);
            this.showNotification = true;
            this.message = 'Errore durante l\'aggiornamento del prodotto';
            this.type = 'error';
          }
        );
      } else {
        console.error("ID prodotto mancante!");
      }
      this.showNotification = false;
    }
    


      onServiceUpdate(servizio : any) {
        const idServizio = this.servizio.id_servizio;
        console.log("idServizio", idServizio);
      
        if (idServizio) {
          this.ServizioService.updateServizio(idServizio, servizio).subscribe(
            (response) => {
              console.log("Servizio aggiornato con successo", response);
              this.caricaServizi(this.idCategoriaSelezionata); // Ricarica i servizi
              this.showNotification = true;
              this.message = 'Servizio aggiornato';
              this.type = 'success';
            },
            (error) => {
              console.error("Errore durante l'aggiornamento del servizio", error);
              this.showNotification = true;
              this.message = 'Errore durante l\'aggiornamento del servizio';
              this.type = 'error';
            }
          );
        } else {
          console.log("ID servizio mancante!");
      }
    }

    modificaServizio(servizio: any) {
      this.isServizioUpdate = true;
      this.servizio = servizio;

      if (this.isServizioUpdate && this.servizio) {
        this.prodottoForm.patchValue({
          nome_servizio: this.servizio.nome_servizio,
          descrizione_servizio: this.servizio.descrizione_servizio,
          costoUnitario: this.servizio.costoUnitario,
        });
      }else{
        console.log("servizio undefined o null");
      }
      
      this.prodottoForm.patchValue(servizio);
    }

}
