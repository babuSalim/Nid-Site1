import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObtainNidData } from './obtain-nid-data';

describe('ObtainNidData', () => {
  let component: ObtainNidData;
  let fixture: ComponentFixture<ObtainNidData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObtainNidData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObtainNidData);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
