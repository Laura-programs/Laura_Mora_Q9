import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterpolationPb } from './interpolation-pb';

describe('InterpolationPb', () => {
  let component: InterpolationPb;
  let fixture: ComponentFixture<InterpolationPb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterpolationPb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterpolationPb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
