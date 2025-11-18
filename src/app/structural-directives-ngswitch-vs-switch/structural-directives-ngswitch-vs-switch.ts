import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directives-ngswitch-vs-switch',
  imports: [CommonModule, FormsModule],
  templateUrl: './structural-directives-ngswitch-vs-switch.html',
  styleUrl: './structural-directives-ngswitch-vs-switch.scss',
})
export class StructuralDirectivesNgswitchVsSwitch {
  grade: number = 0;
  degree: number = 0;
  set(x: number) {
    this.degree = x;
  }
  getGradeCategory(): string {
    if (this.grade >= 90) return 'excellent';
    if (this.grade >= 80) return 'very-good';
    if (this.grade >= 70) return 'good';
    if (this.grade >= 50) return 'pass';
    return 'fail';
  }
}
