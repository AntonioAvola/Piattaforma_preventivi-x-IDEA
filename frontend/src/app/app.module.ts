import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginPageComponent } from './views/login-page/login-page.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RegistrazionePageComponent } from './views/registrazione-page/registrazione-page.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomePageComponent } from './views/home-page/home-page.component';
import { LoaderComponent } from './views/loader/loader.component';
import { LoadingService } from './services/loading.service';
import { LoaderInterceptorInterceptor } from './interceptor/loader-interceptor.interceptor';
import { FooterComponent } from './views/footer/footer.component';
import { AuthInterceptor } from './interceptor/auth.interceptor';
import { MiniCardCreaPreventivoComponent } from './views/mini-card-crea-preventivo/mini-card-crea-preventivo.component';
import { FormsModule } from '@angular/forms';
import { ProdottiPreventivoPageComponent } from './views/prodotti-preventivo-page/prodotti-preventivo-page.component';
import { CardAggiungiProdottoComponent } from './views/card-aggiungi-prodotto/card-aggiungi-prodotto.component';
import { RiepilogoComponent } from './views/riepilogo/riepilogo.component';
import { CatalogoProdottiComponent } from './views/catalogo-prodotti/catalogo-prodotti.component';
import { CardAggiungiServizioComponent } from './views/card-aggiungi-servizio/card-aggiungi-servizio.component';
import { NgxSliderModule } from '@angular-slider/ngx-slider';
import { NotificationComponent } from './views/notification/notification.component';





@NgModule({
  declarations: [
    AppComponent,
    LoginPageComponent,
    RegistrazionePageComponent,
    HomePageComponent,
    LoaderComponent,
    FooterComponent,
    MiniCardCreaPreventivoComponent,
    ProdottiPreventivoPageComponent,
    CardAggiungiProdottoComponent,
    RiepilogoComponent,
    CatalogoProdottiComponent,
    CardAggiungiServizioComponent,
    NotificationComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    FormsModule,
    NgxSliderModule
  ],
  providers: [{provide: HTTP_INTERCEPTORS, useClass: LoaderInterceptorInterceptor, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true}],
  bootstrap: [AppComponent]
})
export class AppModule { }
