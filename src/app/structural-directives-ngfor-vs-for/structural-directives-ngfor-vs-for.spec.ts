import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectivesNgforVsFor } from './structural-directives-ngfor-vs-for';

describe('StructuralDirectivesNgforVsFor', () => {
  let component: StructuralDirectivesNgforVsFor;
  let fixture: ComponentFixture<StructuralDirectivesNgforVsFor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectivesNgforVsFor],
    }).compileComponents();

    fixture = TestBed.createComponent(StructuralDirectivesNgforVsFor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
