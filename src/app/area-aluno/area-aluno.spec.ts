import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaAluno } from './area-aluno';

describe('AreaAluno', () => {
  let component: AreaAluno;
  let fixture: ComponentFixture<AreaAluno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AreaAluno],
    }).compileComponents();

    fixture = TestBed.createComponent(AreaAluno);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
