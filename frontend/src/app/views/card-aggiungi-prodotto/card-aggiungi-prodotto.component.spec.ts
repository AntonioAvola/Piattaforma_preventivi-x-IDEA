import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardAggiungiProdottoComponent } from './card-aggiungi-prodotto.component';

describe('CardAggiungiProdottoComponent', () => {
  let component: CardAggiungiProdottoComponent;
  let fixture: ComponentFixture<CardAggiungiProdottoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardAggiungiProdottoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardAggiungiProdottoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
