import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnrollNid } from './enroll-nid';

describe('EnrollNid', () => {
  let component: EnrollNid;
  let fixture: ComponentFixture<EnrollNid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnrollNid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnrollNid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
