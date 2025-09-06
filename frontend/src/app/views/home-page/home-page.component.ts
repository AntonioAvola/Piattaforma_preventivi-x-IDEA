import { Component, ElementRef, HostListener, OnInit, Renderer2, ViewChild } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { PreventiviService } from 'src/app/services/preventivi.service';
import { Router } from '@angular/router';
import { CategoriaService } from 'src/app/services/categoria.service';
import { CategoriaServiceService } from 'src/app/services/categoria-service.service';
import { AuthServiceService } from 'src/app/services/auth-service.service';
import { Options } from '@angular-slider/ngx-slider';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
  animations: [
    trigger('fade', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('500ms', style({ opacity: 0 })),
      ]),
    ]),
  ]
})
export class HomePageComponent implements OnInit {

  preventivi: any[] = [];
  isMenuOpen: boolean = false;
  username : string = 'Utente';
  email : string = 'Email';


  isDropOpen: boolean = false;
  private clickListener: (() => void) | null = null;
  showMiniCard : boolean = false;
  showCategoryMiniCard : boolean = false;
  showCardAddService : boolean = false;
  preventivoNome: string = '';
  message: string = '';
  showCardAddProdotto: boolean = false;
  selectedPreventivo: any;

  searchTerm : String  = '';
  filteredPreventivo : any[] = [];
  

  selectedPrice: string | null = null;  
  selectedStatus: string | null = null;

  currentPage = 0;
  itemsPerPage = 6;

  modalType: 'categoria' | 'preventivo' | null = null;

  showNotification: boolean = false;
  messageNotification: string = '';
  type: 'success' | 'warning' = 'success';

  minPrice: number = 0;
  maxPrice: number = 1000000;
  sliderOptions: Options = {
  floor: 0,              
  ceil: 1000000,            
  step: 1000,             
  hideLimitLabels: true,
  hidePointerLabels: true,  
  getPointerColor: (value: number) => '#31A68F', 
  getSelectionBarColor: () => '#31A68F',
  };


  @ViewChild('headerCard', { static: true }) headerCard!: ElementRef;
  @ViewChild('dots', { static: true }) dotsElement: ElementRef | undefined;

  constructor(private render: Renderer2, private preventiviService : PreventiviService, private router : Router,
    private categoriaService : CategoriaService, private ServizioService : CategoriaServiceService, private authService: AuthServiceService
  ) { }

  ngOnInit(): void {
    this.getPreventivi();
    this.username = this.authService.getUsername();
    this.email = this.authService.getEmail();
    console.log('email:', this.email);
  }


  onSearch() {
    this.filteredPreventivo = this.preventivi
    .filter(preventivo => {
      
      const matchesSearchTerm = this.searchTerm.trim() === '' || preventivo.nome_preventivo.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesPrice = (preventivo.total >= this.minPrice && preventivo.total <= this.maxPrice);

      const matchesStatus = !this.selectedStatus || preventivo.status === this.selectedStatus;

      return matchesSearchTerm && matchesPrice && matchesStatus;
    });
  }

  onPriceRangeChange(): void{
    if (this.maxPrice < this.minPrice) {
      this.maxPrice = this.minPrice; 
    }
    this.onSearch();
  }

  setPriceFilter(price: string) {
    if (this.selectedPrice === price) {
      this.selectedPrice = null;
    } else {
      this.selectedPrice = price;
    }
    this.onSearch();
  }
  
  setStatusFilter(status: string) {
    if (this.selectedStatus === status) {
      this.selectedStatus = null;
    } else {
      this.selectedStatus = status;
    }
    this.onSearch();
  }

  visualizzaDettagliPreventivo(preventivo: any) {
    this.selectedPreventivo = preventivo;
    this.router.navigate(['/prodottiPreventivo', preventivo.id]);
  }

  getPreventivi(){
    this.preventiviService.getPreventivi().subscribe((data) => {
      this.preventivi = data;
      this.filteredPreventivo = data;
      console.log('Preventivi:', this.preventivi);
    });
  }

  toggleCardAddProdotto() {
    this.showCardAddProdotto = !this.showCardAddProdotto;
  }

  toggleCardAddService(){
    this.showCardAddService = !this.showCardAddService;
  }

  toggleMiniCard() {
    this.showMiniCard = !this.showMiniCard;
  }

  toggleCategoryMiniCard() {
    this.showCategoryMiniCard = !this.showCategoryMiniCard
  }

  toggleDropDown() {
    this.isDropOpen = !this.isDropOpen;

    if (this.isDropOpen) {
      this.addDocumentClickListener();
    } else {
      this.removeDocumentClickListener();
    }
  }

  closeDropDown() {
    this.isDropOpen = false;
    this.removeDocumentClickListener();
  }


  private addDocumentClickListener() {
    this.clickListener = this.render.listen('document', 'click', (event: Event) => {
      if (!this.headerCard.nativeElement.contains(event.target as Node)) {
        this.closeDropDown();
      }
    });
  }

  private removeDocumentClickListener() {
    if (this.clickListener) {
      this.clickListener();
      this.clickListener = null;
    }
}

  eliminaPreventivo(id: string) {
    if(!confirm('Sei sicuro di voler eliminare questo preventivo?')) {
      return;
    }else{
      this.preventiviService.eliminaPreventivo(id).subscribe(() => {
        this.showNotification = true;
        this.type = 'success';
        this.messageNotification = 'Preventivo eliminato con successo';
        console.log('elimino il preventivo con id: ', id);
        this.preventivi = this.preventivi.filter((preventivo) => preventivo._id !== id);
        this.getPreventivi();
      });
    }
  }

  onConferma(data: { 
    tipo: string; 
    nome?: string; 
    descrizione_categoria?: string; 
    nome_categoria?: string;
    categoriaTipo?: string  
  }) {
    if (data.tipo === 'preventivo') {
      this.preventiviService.creaPreventivo(data.nome!).subscribe(
        response => {
          console.log('Preventivo creato:', response);
          if (response.preventivo && response.preventivo.id) {
            this.router.navigate(['/prodottiPreventivo', response.preventivo.id]);
          } else {
            console.error('ID preventivo non trovato nella risposta:', response);
            alert('Errore: ID preventivo non trovato.');
          }
        },
        error => {
          console.error('Errore nella creazione del preventivo:', error);
          alert('Errore nella creazione del preventivo.');
        }
      );
    } else if (data.tipo === 'categoria') {
      console.log('data.nome_categoria:', data.nome_categoria);
      
      if (data.categoriaTipo === 'prodotto') {
        console.log('Categoria tipo Prodotto selezionata');
        this.categoriaService.creaCategoria(data.nome_categoria!, data.descrizione_categoria!).subscribe(
          response => {
            console.log('Categoria Prodotto creata:', response);
          },
          error => {
            console.error('Errore nella creazione della categoria prodotto:', error);
            alert('Errore nella creazione della categoria prodotto.');
          }
        );
      } else if (data.categoriaTipo === 'servizio') {
        console.log('Categoria tipo Servizio selezionata');
        this.ServizioService.createCategoriaServizio(data.nome_categoria!, data.descrizione_categoria!).subscribe(
          response => {
            console.log('Categoria Servizio creata:', response);
          },
          error => {
            console.error('Errore nella creazione della categoria servizio:', error);
            alert('Errore nella creazione della categoria servizio.');
          }
        );
      } else {
        console.log('Categoria non selezionata o tipo sconosciuto');
        alert('Errore: tipo di categoria non valido');
      }
    }
  }
  

  closeCard(){
    console.log('chiudo la card');
    this.showCardAddProdotto = false;
    this.showCardAddService = false;
  }

  openModal(type: 'categoria' | 'preventivo') {
    this.modalType = type;
    console.log(`Modal aperto per: ${type}`);
  }

 goToCatalogo(){
    this.router.navigate(['/catalogoProdotti']);
 }

 toggleLogout(){
    this.isMenuOpen = !this.isMenuOpen;

    if(this.isMenuOpen){
      this.addDocumentClickListener();
  }else{
      this.removeDocumentClickListener();
    }
  }

  logout(){
    this.authService.removeToken();
    localStorage.removeItem('username');
    this.router.navigate(['/']);
    this.closeDropDown();
    this.isMenuOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const menu = document.querySelector('.dropdown-menu');
    const dots = document.querySelector('.dots');
    if (this.isMenuOpen && menu && dots && !menu.contains(event.target as Node) && !dots.contains(event.target as Node)) {
      this.isMenuOpen = false;
    }
  }

  onError(event: Event){
    const img = event.target as HTMLImageElement;
    img.src = '../../../assets/avatar.jpg';
  }

  mostraNotifica(evento: { esito: string, messaggio: string }) {
    this.showNotification = false;
    setTimeout(() => {
      this.type = evento.esito === 'success' ? 'success' : 'warning';
      this.messageNotification = evento.messaggio;
      this.showNotification = true; 
    }, 10);
  }

  onCloseNotification() {
    this.showNotification = false;
  }

}
