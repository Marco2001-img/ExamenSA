import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesGuardarComponent } from './roles-guardar.component';

describe('RolesGuardarComponent', () => {
  let component: RolesGuardarComponent;
  let fixture: ComponentFixture<RolesGuardarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RolesGuardarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolesGuardarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
