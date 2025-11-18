import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table-de-multiplication-10',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table-de-multiplication-10.html',
  styleUrls: ['./table-de-multiplication-10.scss'],
})
export class TableDeMultiplication10Component {
  // Générer toutes les tables
  tables = this.generateAllTables();

  private generateAllTables() {
    const tables = [];
    for (let i = 1; i <= 10; i++) {
      const rows = [];
      for (let j = 1; j <= 10; j++) {
        rows.push({
          multiplier: j,
          result: i * j,
        });
      }
      tables.push({
        number: i,
        rows: rows,
      });
    }
    return tables;
  }

  // Diviser en groupes de 5 tables
  getTableGroups() {
    const groups = [];
    for (let i = 0; i < this.tables.length; i += 5) {
      groups.push(this.tables.slice(i, i + 5));
    }
    return groups;
  }

  // Couleurs différentes pour chaque table
  getHeaderColor(tableNumber: number): string {
    const colors = [
      '#FF6B6B', // 1 - Rouge
      '#4ECDC4', // 2 - Turquoise
      '#45B7D1', // 3 - Bleu clair
      '#96CEB4', // 4 - Vert
      '#FFEAA7', // 5 - Jaune
      '#DDA0DD', // 6 - Violet
      '#98D8C8', // 7 - Vert menthe
      '#F7DC6F', // 8 - Jaune doré
      '#BB8FCE', // 9 - Lavande
      '#85C1E9', // 10 - Bleu ciel
    ];
    return colors[tableNumber - 1] || '#6c757d';
  }
}
