import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NidVerification } from './nid-verification';

describe('NidVerification', () => {
  let component: NidVerification;
  let fixture: ComponentFixture<NidVerification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NidVerification]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NidVerification);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
