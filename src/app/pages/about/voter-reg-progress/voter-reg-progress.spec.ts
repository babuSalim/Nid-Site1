import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoterRegProgress } from './voter-reg-progress';

describe('VoterRegProgress', () => {
  let component: VoterRegProgress;
  let fixture: ComponentFixture<VoterRegProgress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoterRegProgress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoterRegProgress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
