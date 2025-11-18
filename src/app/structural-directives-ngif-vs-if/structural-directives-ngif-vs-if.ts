import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directives-ngif-vs-if',
  imports: [CommonModule, FormsModule],
  templateUrl: './structural-directives-ngif-vs-if.html',
  styleUrl: './structural-directives-ngif-vs-if.scss',
})
export class StructuralDirectivesNgifVsIf {
  isChecked: boolean = false;
  isInputBox: boolean = true;
  input1: string = '';
  input2: string = '';
  onClick() {
    this.isChecked = !this.isChecked;
  }
  onShow() {
    this.isInputBox = true;
  }
  onHide() {
    this.isInputBox = false;
  }
}
