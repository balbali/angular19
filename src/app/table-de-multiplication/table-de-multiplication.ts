import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-de-multiplication',
  imports: [CommonModule, FormsModule],
  templateUrl: './table-de-multiplication.html',
  styleUrl: './table-de-multiplication.scss',
})
export class TableDeMultiplication {
  // Signal modifiable (writable signal)
  nombreChoisi = signal(5);

  // Signal calculé : génère la table de multiplication
  tableMultiplication = computed(() => {
    const nombre = this.nombreChoisi();
    const table = [];

    for (let i = 1; i <= 10; i++) {
      table.push({
        multiplicateur: i,
        resultat: nombre * i,
      });
    }

    return table;
  });

  // Signal calculé : somme de tous les résultats
  sommeTotale = computed(() => {
    return this.tableMultiplication().reduce((sum, ligne) => sum + ligne.resultat, 0);
  });

  // Signal calculé : plus grand résultat
  plusGrandResultat = computed(() => {
    const table = this.tableMultiplication();
    return table[table.length - 1].resultat;
  });

  // Signal calculé : moyenne des résultats
  moyenne = computed(() => {
    const total = this.sommeTotale();
    return (total / 10).toFixed(1);
  });
}
