import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SopNid } from './sop-nid';

describe('SopNid', () => {
  let component: SopNid;
  let fixture: ComponentFixture<SopNid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SopNid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SopNid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
