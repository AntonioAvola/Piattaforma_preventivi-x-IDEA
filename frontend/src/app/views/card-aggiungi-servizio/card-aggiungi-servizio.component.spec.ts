import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardAggiungiServizioComponent } from './card-aggiungi-servizio.component';

describe('CardAggiungiServizioComponent', () => {
  let component: CardAggiungiServizioComponent;
  let fixture: ComponentFixture<CardAggiungiServizioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardAggiungiServizioComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardAggiungiServizioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
