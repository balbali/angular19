import { CommonModule,CurrencyPipe  } from '@angular/common';
import { Component, signal, computed, linkedSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-linked-signals',
  standalone: true,
  imports: [CommonModule, FormsModule,CurrencyPipe],

  templateUrl: './linked-signals.html',
  styleUrls: ['./linked-signals.scss'],
})
export class LinkedSignals {
  quantitySignal = signal(1);
  unitPriceSignal = signal(100);
  total = linkedSignal({
    source: this.quantitySignal,
    computation: () => this.unitPriceSignal() * this.quantitySignal(),
  });
  calculate() {
    this.quantitySignal.set(3);
    this.unitPriceSignal.set(200);
  }
}
