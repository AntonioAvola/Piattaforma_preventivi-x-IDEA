import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './views/login-page/login-page.component';
import { RegistrazionePageComponent } from './views/registrazione-page/registrazione-page.component';
import { AuthGuard } from './guard/auth.guard';
import { HomePageComponent } from './views/home-page/home-page.component';
import { ProdottiPreventivoPageComponent } from './views/prodotti-preventivo-page/prodotti-preventivo-page.component';
import { RiepilogoComponent } from './views/riepilogo/riepilogo.component';
import { CatalogoProdottiComponent } from './views/catalogo-prodotti/catalogo-prodotti.component';

const routes: Routes = [
  {path: '', component: LoginPageComponent},
  {path: 'registrazione', component: RegistrazionePageComponent},
  {path: 'home', component: HomePageComponent, canActivate: [AuthGuard]},
  {path: 'prodottiPreventivo/:id', component: ProdottiPreventivoPageComponent, canActivate: [AuthGuard]},
  {path: 'getPreventivoById/:id', component: RiepilogoComponent, canActivate: [AuthGuard]},
  {path: 'catalogoProdotti', component: CatalogoProdottiComponent, canActivate: [AuthGuard]},
  {path: 'riepilogo/:id', component: RiepilogoComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
