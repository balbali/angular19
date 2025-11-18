import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectivesNgifVsIf } from './structural-directives-ngif-vs-if';

describe('StructuralDirectivesNgifVsIf', () => {
  let component: StructuralDirectivesNgifVsIf;
  let fixture: ComponentFixture<StructuralDirectivesNgifVsIf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectivesNgifVsIf],
    }).compileComponents();

    fixture = TestBed.createComponent(StructuralDirectivesNgifVsIf);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
