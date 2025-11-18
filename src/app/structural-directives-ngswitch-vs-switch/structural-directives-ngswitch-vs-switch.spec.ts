import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectivesNgswitchVsSwitch } from './structural-directives-ngswitch-vs-switch';

describe('StructuralDirectivesNgswitchVsSwitch', () => {
  let component: StructuralDirectivesNgswitchVsSwitch;
  let fixture: ComponentFixture<StructuralDirectivesNgswitchVsSwitch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectivesNgswitchVsSwitch],
    }).compileComponents();

    fixture = TestBed.createComponent(StructuralDirectivesNgswitchVsSwitch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
