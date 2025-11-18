import { Component, signal, linkedSignal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-converter',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl:'./exemple-change.html',
  styleUrl: './exemple-change.scss', })
export class ConverterComponent {
  // Taux de change modifiable
  tauxChange = signal(1.08);
  
  // Signal pour les euros
  euro = signal(100);
  
  // Dollar lié aux euros via linkedSignal
  dollar = linkedSignal({
    source: this.euro,
    computation: () => this.euro() * this.tauxChange()
  });

  // Si vous voulez aussi la conversion inverse
   euroFromDollar = linkedSignal({
     source: this.dollar,
     computation: () => this.dollar() / this.tauxChange()
   });
}