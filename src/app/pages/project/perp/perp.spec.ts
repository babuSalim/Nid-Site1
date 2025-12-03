import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Perp } from './perp';

describe('Perp', () => {
  let component: Perp;
  let fixture: ComponentFixture<Perp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Perp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Perp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
