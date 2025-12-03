import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lawsandrules } from './lawsandrules';

describe('Lawsandrules', () => {
  let component: Lawsandrules;
  let fixture: ComponentFixture<Lawsandrules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lawsandrules]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lawsandrules);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
