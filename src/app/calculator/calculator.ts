import { Component, signal, effect, computed, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator implements OnInit, OnDestroy {
  // Signals pour les nombres à additionner
  number1 = signal(0);
  number2 = signal(0);

  // Signal computed pour le résultat
  result = computed(() => this.number1() + this.number2());

  // Signal pour l'historique des calculs
  calculationHistory = signal<string[]>([]);

  // Signal pour le timestamp du dernier calcul
  lastCalculationTimestamp = signal<number | null>(null);

  // Signal pour forcer la mise à jour du temps
  currentTime = signal(Date.now());

  private timer: any;

  // Computed signals pour les statistiques
  totalCalculations = computed(() => this.calculationHistory().length);

  positiveResults = computed(
    () =>
      this.calculationHistory().filter((calc) => {
        const parts = calc.split('= ');
        return parts.length > 1 && parseInt(parts[1]) > 0;
      }).length,
  );

  // Computed pour le texte du résultat actuel
  currentCalculationText = computed(
    () => `${this.number1()} + ${this.number2()} = ${this.result()}`,
  );

  // Computed pour le temps écoulé - SOLUTION SANS PIPE
  lastCalculationTime = computed(() => {
    const lastCalc = this.lastCalculationTimestamp();
    const now = this.currentTime();

    if (!lastCalc) return 'Jamais';

    const differenceSecondes = Math.floor((now - lastCalc) / 1000);

    if (differenceSecondes < 60) {
      return `Il y a ${differenceSecondes} sec`;
    } else if (differenceSecondes < 3600) {
      const minutes = Math.floor(differenceSecondes / 60);
      return `Il y a ${minutes} min${minutes > 1 ? 's' : ''}`;
    } else if (differenceSecondes < 86400) {
      const heures = Math.floor(differenceSecondes / 3600);
      return `Il y a ${heures} h`;
    } else {
      const jours = Math.floor(differenceSecondes / 86400);
      return `Il y a ${jours} jour${jours > 1 ? 's' : ''}`;
    }
  });

  ngOnInit() {
    // Démarrer le timer pour mettre à jour le temps écoulé chaque seconde
    this.timer = setInterval(() => {
      this.currentTime.set(Date.now());
    }, 1000);
  }

  ngOnDestroy() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  // Effets
  constructor() {
    // EFFECT : Ajouter automatiquement aux calculs quand les nombres changent
    effect(() => {
      const currentResult = this.result();
      const num1 = this.number1();
      const num2 = this.number2();

      // Éviter l'ajout initial au chargement
      if (this.calculationHistory().length === 0) return;

      if ((num1 !== 0 || num2 !== 0) && !isNaN(currentResult)) {
        const lastEntry = this.calculationHistory()[0];
        const currentEntry = `${num1} + ${num2} = ${currentResult}`;

        if (!lastEntry || lastEntry !== currentEntry) {
          this.addToHistory(num1, num2, currentResult);
        }
      }
    });
  }

  // Méthode publique pour ajouter à l'historique
  addToHistory(num1: number, num2: number, result: number): void {
    const calculation = `${num1} + ${num2} = ${result}`;

    this.calculationHistory.update((history) => {
      const newHistory = [calculation, ...history];
      return newHistory.slice(0, 5);
    });

    this.lastCalculationTimestamp.set(Date.now());
    this.currentTime.set(Date.now()); // Force la mise à jour immédiate
  }

  // Méthode pour réinitialiser
  resetCalculator(): void {
    this.number1.set(0);
    this.number2.set(0);
    this.calculationHistory.set([]);
    this.lastCalculationTimestamp.set(null);
    this.currentTime.set(Date.now());
  }

  // Initialiser avec quelques calculs
  initializeWithData(): void {
    this.calculationHistory.set(['0 + 2 = 2', '0 + 1 = 1', '0 + -1 = -1']);
    this.lastCalculationTimestamp.set(Date.now());
  }

  // Méthode utilitaire pour les classes Bootstrap dynamiques
  getResultAlertClass(): string {
    const res = this.result();
    if (res > 100) return 'alert-success';
    if (res < 0) return 'alert-danger';
    if (res === 0) return 'alert-warning';
    return 'alert-primary';
  }

  getResultBadgeClass(): string {
    const res = this.result();
    if (res > 100) return 'bg-success';
    if (res < 0) return 'bg-danger';
    if (res === 0) return 'bg-warning';
    return 'bg-primary';
  }
}
