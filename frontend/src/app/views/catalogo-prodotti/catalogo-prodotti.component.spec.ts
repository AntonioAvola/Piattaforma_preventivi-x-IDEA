import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CatalogoProdottiComponent } from './catalogo-prodotti.component';

describe('CatalogoProdottiComponent', () => {
  let component: CatalogoProdottiComponent;
  let fixture: ComponentFixture<CatalogoProdottiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CatalogoProdottiComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CatalogoProdottiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
