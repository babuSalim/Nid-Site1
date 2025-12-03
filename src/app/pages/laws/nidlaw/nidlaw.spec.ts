import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nidlaw } from './nidlaw';

describe('Nidlaw', () => {
  let component: Nidlaw;
  let fixture: ComponentFixture<Nidlaw>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nidlaw]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nidlaw);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
