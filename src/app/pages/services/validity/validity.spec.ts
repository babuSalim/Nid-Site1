import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Validity } from './validity';

describe('Validity', () => {
  let component: Validity;
  let fixture: ComponentFixture<Validity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Validity]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Validity);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
