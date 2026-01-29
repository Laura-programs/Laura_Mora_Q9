import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidacionFormulario } from './validacion-formulario';

describe('ValidacionFormulario', () => {
  let component: ValidacionFormulario;
  let fixture: ComponentFixture<ValidacionFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidacionFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidacionFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
