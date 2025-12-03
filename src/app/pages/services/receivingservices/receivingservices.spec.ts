import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Receivingservices } from './receivingservices';

describe('Receivingservices', () => {
  let component: Receivingservices;
  let fixture: ComponentFixture<Receivingservices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Receivingservices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Receivingservices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
