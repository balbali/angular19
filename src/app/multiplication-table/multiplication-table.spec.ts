import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultiplicationTable } from './multiplication-table';

describe('MultiplicationTable', () => {
  let component: MultiplicationTable;
  let fixture: ComponentFixture<MultiplicationTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MultiplicationTable],
    }).compileComponents();

    fixture = TestBed.createComponent(MultiplicationTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
