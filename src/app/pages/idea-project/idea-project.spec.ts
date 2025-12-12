import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdeaProject } from './idea-project';

describe('IdeaProject', () => {
  let component: IdeaProject;
  let fixture: ComponentFixture<IdeaProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IdeaProject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IdeaProject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
