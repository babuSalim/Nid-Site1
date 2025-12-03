import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FBkash } from './f-bkash';

describe('FBkash', () => {
  let component: FBkash;
  let fixture: ComponentFixture<FBkash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FBkash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FBkash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
