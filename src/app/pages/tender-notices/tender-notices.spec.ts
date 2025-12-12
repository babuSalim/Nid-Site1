import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TenderNotices } from './tender-notices';

describe('TenderNotices', () => {
  let component: TenderNotices;
  let fixture: ComponentFixture<TenderNotices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TenderNotices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TenderNotices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
