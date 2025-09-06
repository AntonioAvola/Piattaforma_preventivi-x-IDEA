import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiniCardCreaPreventivoComponent } from './mini-card-crea-preventivo.component';

describe('MiniCardCreaPreventivoComponent', () => {
  let component: MiniCardCreaPreventivoComponent;
  let fixture: ComponentFixture<MiniCardCreaPreventivoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MiniCardCreaPreventivoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiniCardCreaPreventivoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
