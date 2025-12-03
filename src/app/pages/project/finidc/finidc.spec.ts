import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Finidc } from './finidc';

describe('Finidc', () => {
  let component: Finidc;
  let fixture: ComponentFixture<Finidc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Finidc]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Finidc);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
