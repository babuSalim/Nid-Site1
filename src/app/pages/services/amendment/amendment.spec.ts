import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Amendment } from './amendment';

describe('Amendment', () => {
  let component: Amendment;
  let fixture: ComponentFixture<Amendment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Amendment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Amendment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
