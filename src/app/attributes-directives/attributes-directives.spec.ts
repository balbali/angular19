import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributesDirectives } from './attributes-directives';

describe('AttributesDirectives', () => {
  let component: AttributesDirectives;
  let fixture: ComponentFixture<AttributesDirectives>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttributesDirectives],
    }).compileComponents();

    fixture = TestBed.createComponent(AttributesDirectives);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
