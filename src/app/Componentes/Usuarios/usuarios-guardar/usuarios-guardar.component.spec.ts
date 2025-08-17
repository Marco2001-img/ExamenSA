import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuariosGuardarComponent } from './usuarios-guardar.component';

describe('UsuariosGuardarComponent', () => {
  let component: UsuariosGuardarComponent;
  let fixture: ComponentFixture<UsuariosGuardarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuariosGuardarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuariosGuardarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
