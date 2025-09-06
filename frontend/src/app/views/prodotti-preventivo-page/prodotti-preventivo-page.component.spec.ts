import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdottiPreventivoPageComponent } from './prodotti-preventivo-page.component';

describe('ProdottiPreventivoPageComponent', () => {
  let component: ProdottiPreventivoPageComponent;
  let fixture: ComponentFixture<ProdottiPreventivoPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProdottiPreventivoPageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdottiPreventivoPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
