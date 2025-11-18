import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-multiplication-table',
  imports: [CommonModule, FormsModule],
  templateUrl: './multiplication-table.html',
  styleUrl: './multiplication-table.scss',
})
export class MultiplicationTable {
  tables = signal(this.generateMultiplicationTables());

  private generateMultiplicationTables() {
    const tables = [];
    for (let i = 1; i <= 10; i++) {
      const table = {
        number: i,
        rows: [] as { multiplier: number; result: number }[],
      };

      for (let j = 1; j <= 10; j++) {
        table.rows.push({
          multiplier: j,
          result: i * j,
        });
      }

      tables.push(table);
    }
    return tables;
  }

  // Méthode pour diviser les tables en groupes de 5
  getTableGroups() {
    const tables = this.tables();
    const groups = [];

    for (let i = 0; i < tables.length; i += 5) {
      groups.push(tables.slice(i, i + 5));
    }

    return groups;
  }

  // Méthode pour gérer les colonnes vides
  getEmptyColumns(groupLength: number): number[] {
    const emptyCount = 5 - groupLength;
    return emptyCount > 0 ? Array(emptyCount).fill(0) : [];
  }
}
