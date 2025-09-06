import { animate, style, transition, trigger } from '@angular/animations';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PreventiviService } from 'src/app/services/preventivi.service';
import { ProdottiService } from 'src/app/services/prodotti.service';
import { ServizioService } from 'src/app/services/servizio.service';

@Component({
  selector: 'app-riepilogo',
  templateUrl: './riepilogo.component.html',
  styleUrls: ['./riepilogo.component.css'],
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
export class RiepilogoComponent implements OnInit {
  preventivo: any; 
  prodotti: any[] = []; 
  servizi: any[] = []; 
  loading: boolean = true;
  error: string | null = null;

  Tot_HH : number = 0;
  Tot_HH_price : number = 0;
  Tot_Mat : number = 0;
  Tot_Mat_price : number = 0;

  Tot_Consuntivo_HH : number = 0;
  Tot_Consuntivo_Mat_price : number = 0;
  Margine_HH : number = 0;
  Margine_Mat : number = 0;

  Scostamento_Ore : number = 0;
  Scostamento_Mat : number = 0; 

  Costi_Totali : number = 0;

  ricaricoMateriali: number = 0; 
  ricaricoOre: number = 0;   
  
  Tot_HH_price_with_ricarico: number = 0; // Totale ore prezzo con ricarico
  Tot_Mat_price_with_ricarico: number = 0; // Totale materiali prezzo con ricarico
  Tot_ricarico_preventivo: number = 0; // Totale ricarico preventivo
  Tot_prezzo_con_ricarico: number = 0; // Totale prezzo totale con ricarico

  isDropdownVisible: boolean = false;

  modaleVisibile = false;

  modalVisibileService = false;
  
  prodottoModificato: any;

  servizioModificato: any;



  private clickListener: (() => void) | null = null;

  @ViewChild('statusClass', { static: true }) statusClass!: ElementRef;


  constructor(private route: ActivatedRoute, private preventiviService : PreventiviService, private prodottoService : ProdottiService, 
    private servizioService : ServizioService, private http: HttpClient, private render: Renderer2) {  
  }

  ngOnInit(): void {
    const preventivoId = this.route.snapshot.paramMap.get('id');
    if (preventivoId) {
      this.preventiviService.getProdottiandServizi(preventivoId).subscribe({
        next: (data) => {
          this.preventivo = data;
          this.prodotti = data.prodotti || [];
          console.log("Prodotto:", this.prodotti);
          this.servizi = data.servizi || [];
          this.loading = false;

          this.calcolaTotaleOre();
          this.calcolaTotaleOrePrezzo();
          this.calcolaTotaleMateriali();
          this.calcolaTotaleMaterialiPrezzo();
          this.calcolaTotaleConsuntivoOre();
          this.calcolaTotaleConsuntivoMaterialiPrezzo();
          this.calcolaScostamentoHH();
          this.calcolaScostamentoMat();
          this.calcolaMargineHH();
          this.calcolaMargineMat();
          this.calcolaTotaleOrePrezzoConRicarico();
          this.calcolaTotaleMaterialiPrezzoConRicarico();
          this.calcolaPrezzoTotaleConRicarico();
        },
        error: (err) => {
          this.error = 'Errore durante il caricamento del preventivo, id non presente';
          this.loading = false;
        },
      });
    }
  }

  goBack(): void {
    window.history.back();
  }

  modificaQuantita(prodotto: any, valore: number): void { 
    const nuovaQuantita = prodotto.quantita + valore;
  
    if (nuovaQuantita <= 0) {
      const conferma = confirm(`La quantità è zero. Vuoi eliminare il prodotto "${prodotto.descrizione_prodotto}"?`);
  
      if (conferma) {
        this.prodottoService.deleteProdottoDaPreventivo(this.preventivo.id, prodotto.id_prodotto)
          .subscribe({
            next: () => {
              alert(`Prodotto "${prodotto.descrizione_prodotto}" eliminato con successo.`);
              this.prodotti = this.prodotti.filter((p: any) => p.id_prodotto !== prodotto.id_prodotto);
              this.aggiornaPreventivo();
              this.calcolaCostiTotali();
            },
            error: (error) => {
              alert("Errore durante l'eliminazione del prodotto: " + error.message);
            }
          });
      } else {
        this.prodottoService.updatequantitaProdotto(this.preventivo.id, prodotto.id_prodotto, 1)
          .subscribe({
            next: () => {
              prodotto.quantita = 1;
              this.aggiornaPreventivo();
              this.calcolaCostiTotali();
            },
            error: (error) => {
              alert("Errore durante l'aggiornamento della quantità: " + error.message);
            }
          });
      }
    } else {
      this.prodottoService.updatequantitaProdotto(this.preventivo.id, prodotto.id_prodotto, nuovaQuantita)
        .subscribe({
          next: () => {
            prodotto.quantita = nuovaQuantita;
            this.aggiornaPreventivo();
            this.calcolaCostiTotali();
          },
          error: (error) => {
            alert("Errore durante l'aggiornamento della quantità: " + error.message);
          }
        });
    }
  }
  

  aggiornaPreventivo(): void {
   
    const datiPreventivo = {
      preventivo_id: this.preventivo.id,
      servizi: this.servizi.map((servizio) => ({
        servizio_id: servizio.id_servizio,
        HH_Uomo: servizio.HH_Uomo
      })),
      prodotti: this.prodotti.map((prodotto) => ({
        prodotto_id: prodotto.id_prodotto,
        quantita: prodotto.quantita
      }))
    };
  
    
    this.http.put('/api/aggiornaPreventivo', datiPreventivo).subscribe((response: any) => {
      console.log("Totale complessivo aggiornato:", response.totale);
      this.preventivo.total = response.totale;
    });
  }

  eliminaProdotto(prodotto: any): void {
    const idPreventivo = this.preventivo.id;
    const idProdotto = prodotto.id_prodotto;


    this.prodottoService.deleteProdottoDaPreventivo(idPreventivo, idProdotto).subscribe({
      next: (response: any) => {
        alert(response.message || "Prodotto eliminato con successo!");

        this.prodotti = this.prodotti.filter((p) => p.id_prodotto !== prodotto.id_prodotto);

        this.preventivo.total -= prodotto.prezzo * prodotto.quantita;
        this.aggiornaPreventivo();
        this.calcolaCostiTotali();
      },
      error: (error) => {
        alert("Errore nell'eliminazione del prodotto: " + error.message);
      }
    }); 
  }
  

  eliminaServizio(servizio: any): void {
    const idPreventivo = this.preventivo.id;
    const idServizio = servizio.id_servizio;

    this.servizioService.deleteServizioDaPrevetivo(idPreventivo, idServizio).subscribe({
      next: (response: any) => {
        alert(response.message || "Servizio eliminato con successo!");

        this.servizi = this.servizi.filter((s) => s.id_servizio !== servizio.id_servizio);

        this.preventivo.total -= servizio.prezzo * servizio.HH_Uomo;
        this.calcolaCostiTotali();
      },
      error: (error) => {
        alert("Errore nell'eliminazione del servizio: " + error.message);
      }
    }); 
  }

  calcolaTotaleOre(){
    this.servizi.forEach((servizio) => {
      this.Tot_HH += servizio.HH_Uomo;
    });
    console.log("Totale HH:", this.Tot_HH);
  }

  calcolaTotaleOrePrezzo() {
    // Calcola solo il totale delle ore prezzo senza il ricarico
    this.Tot_HH_price = 0; // Resetta il valore per evitare duplicati
    this.servizi.forEach((servizio) => {
      this.Tot_HH_price += servizio.prezzo * servizio.HH_Uomo;
    });
  
    console.log("Totale HH Price senza ricarico:", this.Tot_HH_price);
  }
  

  calcolaTotaleMateriali(){
    this.Tot_Consuntivo_Mat_price = 0;
    this.prodotti.forEach((prodotto) => {
      this.Tot_Mat += prodotto.quantita;
    });

    const ricarico = (this.Tot_Mat_price * this.ricaricoMateriali) / 100;
    this.Tot_Mat_price += ricarico;
    console.log("Totale Materiali:", this.Tot_Mat);
  }

  calcolaTotaleMaterialiPrezzo(){
    this.prodotti.forEach((prodotto) => {
      this.Tot_Mat_price += prodotto.prezzo * prodotto.quantita;
    });
    console.log("Totale Materiali Price:", this.Tot_Mat_price);
  }

  calcolaTotaleConsuntivoOre(){
    this.servizi.forEach((servizio) => {
      this.Tot_Consuntivo_HH += servizio.Consuntivo_ore;
    });
    console.log("Totale Consuntivo HH:", this.Tot_Consuntivo_HH);
  }
  
  calcolaTotaleConsuntivoMaterialiPrezzo(){
    this.prodotti.forEach((prodotto) => {
      this.Tot_Consuntivo_Mat_price += prodotto.Consuntivo_Mat;
    });
    console.log("Totale Consuntivo Materiali Price:", this.Tot_Consuntivo_Mat_price);
  }

  calcolaMargineHH() {
    let margineOre = 0;
    this.servizi.forEach(servizio => {
      const scostamentoOre = servizio.Consuntivo_ore * servizio.costoUnitario - (servizio.prezzo * servizio.HH_Uomo);
      margineOre += scostamentoOre;
    });
    this.Margine_HH = margineOre;  
    console.log("Margine HH totale:", this.Margine_HH);
  }

  calcolaScostamentoHH(){
    this.servizi.forEach((servizio) => {
      this.Scostamento_Ore = servizio.Consuntivo_ore * servizio.costoUnitario - (servizio.prezzo * servizio.HH_Uomo);
    });
    console.log("Scostamento HH:", this.Scostamento_Ore);
  }


  calcolaScostamentoMat(){
    this.prodotti.forEach((prodotto) => {
      this.Scostamento_Mat = prodotto.Consuntivo_Mat - (prodotto.prezzo * prodotto.quantita);
    });
    console.log("Scostamento Mat:", this.Scostamento_Mat);
  }

  calcolaMargineMat(){
    this.Margine_Mat = this.Tot_Mat_price - this.Tot_Consuntivo_Mat_price;
    console.log("Margine Mat:", this.Margine_Mat);
  }

  calcolaTotaleOrePrezzoConRicarico() {
    if (!isNaN(this.ricaricoOre) && this.ricaricoOre >= 0) {
      const ricarico = this.Tot_HH_price * (this.ricaricoOre / 100);
      this.Tot_HH_price_with_ricarico = this.Tot_HH_price + ricarico;
  
      console.log("Totale HH Price con Ricarico:", this.Tot_HH_price_with_ricarico);
    } else {
      this.Tot_HH_price_with_ricarico = this.Tot_HH_price;
      console.log("Nessun ricarico applicato.");
    }
  }
  
  
  
  
  calcolaTotaleMaterialiPrezzoConRicarico() {
    if (!isNaN(this.ricaricoMateriali) && this.ricaricoMateriali >= 0) {
      const ricarico = this.Tot_Mat_price * (this.ricaricoMateriali / 100);
      this.Tot_Mat_price_with_ricarico = this.Tot_Mat_price + ricarico;
    } else {
      this.Tot_Mat_price_with_ricarico = this.Tot_Mat_price;
    }
    console.log("Totale Materiali Prezzo con Ricarico:", this.Tot_Mat_price_with_ricarico);
  }


  calcolaTotaleRicaricoPreventivo() {
    const totalePreventivo = this.preventivo.total;
    console.log("Totale Preventivo:", totalePreventivo);
    console.log("Totale Prezzo con Ricarico:", this.Tot_prezzo_con_ricarico);

    if (totalePreventivo === 0 || this.Tot_prezzo_con_ricarico === 0) {
        console.error("Errore: Costi o Totale Prezzo con Ricarico non possono essere 0.");
        return 0;
    }

    const ricaricoPercentuale = parseFloat(
        ((1 - (totalePreventivo / this.Tot_prezzo_con_ricarico)) * 100).toFixed(2)
    );

    console.log("Ricarico Percentuale calcolato:", ricaricoPercentuale, "%");
    this.Tot_ricarico_preventivo = ricaricoPercentuale
    return ricaricoPercentuale; 
  }



  calcolaPrezzoTotaleConRicarico(){
    this.Tot_prezzo_con_ricarico = this.Tot_HH_price_with_ricarico + this.Tot_Mat_price_with_ricarico;
    console.log("Totale Prezzo con Ricarico:", this.Tot_prezzo_con_ricarico);
  }

  
  
  


  calcolaCostiTotali(){
    this.Tot_HH = 0;
    this.Tot_HH_price = 0;
    this.Tot_Mat = 0;
    this.Tot_Mat_price = 0;
    this.Tot_Consuntivo_HH = 0;
    this.Tot_Consuntivo_Mat_price = 0;
    this.Margine_HH = 0;
    this.Margine_Mat = 0;
    this.Scostamento_Ore = 0;
    this.Scostamento_Mat = 0;
    this.Tot_prezzo_con_ricarico = 0;
    this.Tot_ricarico_preventivo = 0;

    this.calcolaTotaleOre();
    this.calcolaTotaleOrePrezzo();
    this.calcolaTotaleMateriali();
    this.calcolaTotaleMaterialiPrezzo();
    this.calcolaTotaleConsuntivoOre();
    this.calcolaTotaleConsuntivoMaterialiPrezzo();
    this.calcolaMargineHH();
    this.calcolaScostamentoHH();
    this.calcolaScostamentoMat();
    this.calcolaMargineMat();
    this.calcolaTotaleMaterialiPrezzoConRicarico();
    this.calcolaTotaleOrePrezzoConRicarico();
    this.calcolaPrezzoTotaleConRicarico();
    this.calcolaTotaleRicaricoPreventivo();
    this.calcolaTotaleRicaricoPreventivo();
    
    
  
  }


  updateStatus(status: string) {
    this.isDropdownVisible = false; 
    this.preventivo.status = status; 
    this.preventiviService.updateStatusPreventivo(this.preventivo.id, status).subscribe(response => {
      console.log(response.message);
    }, error => {
      console.error(error);
    });
  }


  toggleDropdown() {
    this.isDropdownVisible = !this.isDropdownVisible;

    if(this.isDropdownVisible){
      this.addDocumentClickListener();
    }else{
      this.removeDocumentClickListener();
    }
  }

  private addDocumentClickListener() {
    this.clickListener = this.render.listen('document', 'click', (event: Event) => {
      if (!this.statusClass.nativeElement.contains(event.target as Node)) {
        this.closeDropDown();
      }
    });
  }
  closeDropDown() {
    this.isDropdownVisible = false;
    this.removeDocumentClickListener();
  }

  private removeDocumentClickListener() {
    if (this.clickListener) {
      this.clickListener();
      this.clickListener = null;
    }
}


apriModale(prodotto: any): void {
  this.prodottoModificato = prodotto;  
  this.modaleVisibile = true;
}

apriModaleServizio(servizio: any): void {
  this.servizioModificato = servizio;  
  this.modalVisibileService = true;
}


chiudiModale(): void {
  this.modaleVisibile = false;
  this.prodottoModificato = null;
}

chiudiModaleServizio(): void {
  this.modalVisibileService = false;
  this.servizioModificato = null;
}

modificaConsuntivoMateriale(): void { 
  this.prodottoService.updateConsuntivoMateriale(this.preventivo.id, this.prodottoModificato.id_prodotto, this.prodottoModificato.Consuntivo_Mat)
    .subscribe({
      next: () => {
        this.aggiornaPreventivo();
        this.calcolaCostiTotali();
        this.chiudiModale();
      },
      error: (error) => {
        alert("Errore durante l'aggiornamento del consuntivo materiale: " + error.message);
      }
    });
}

modificaConsuntivoServizio(): void {
  this.servizioService.updateConsuntivoOre(this.preventivo.id, this.servizioModificato.id_servizio, this.servizioModificato.Consuntivo_ore)
    .subscribe({
      next: () => {
        this.aggiornaPreventivo();
        this.calcolaCostiTotali();
        this.chiudiModaleServizio();
      },
      error: (error) => {
        alert("Errore durante l'aggiornamento del consuntivo ore: " + error.message);
      }
    });
}



}
