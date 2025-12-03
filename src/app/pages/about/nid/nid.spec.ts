import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nid } from './nid';

describe('Nid', () => {
  let component: Nid;
  let fixture: ComponentFixture<Nid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nid);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
