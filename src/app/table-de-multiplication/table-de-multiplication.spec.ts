import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableDeMultiplication } from './table-de-multiplication';

describe('TableDeMultiplication', () => {
  let component: TableDeMultiplication;
  let fixture: ComponentFixture<TableDeMultiplication>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableDeMultiplication],
    }).compileComponents();

    fixture = TestBed.createComponent(TableDeMultiplication);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
