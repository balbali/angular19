import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attributes-directives',
  imports: [CommonModule, FormsModule],
  templateUrl: './attributes-directives.html',
  styleUrl: './attributes-directives.scss',
})
export class AttributesDirectives {
  textColor: string = 'text-success';
  changeColor(color: string) {
    this.textColor = color;
  }
  // 2
  isTextGreen: boolean = false;
  isTextOrange: boolean = false;
  userClass: string = '';
  ngStyleColor: string = 'orange';

  updateColor(ngStyleColor: string) {
    this.ngStyleColor = ngStyleColor;
  }
  customClass: any = {
    color: 'pink',
    height: '150px',
    width: '400px',
    border: '2px solid black',
  };
}
