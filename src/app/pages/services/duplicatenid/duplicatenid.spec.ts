import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Duplicatenid } from './duplicatenid';

describe('Duplicatenid', () => {
  let component: Duplicatenid;
  let fixture: ComponentFixture<Duplicatenid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Duplicatenid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Duplicatenid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
