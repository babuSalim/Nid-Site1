import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpVotDir } from './exp-vot-dir';

describe('ExpVotDir', () => {
  let component: ExpVotDir;
  let fixture: ComponentFixture<ExpVotDir>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpVotDir]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpVotDir);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
