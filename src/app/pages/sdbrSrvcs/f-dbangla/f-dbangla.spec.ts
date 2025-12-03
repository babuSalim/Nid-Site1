import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FDBangla } from './f-dbangla';

describe('FDBangla', () => {
  let component: FDBangla;
  let fixture: ComponentFixture<FDBangla>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FDBangla]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FDBangla);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
