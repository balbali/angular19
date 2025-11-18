import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss',
})
export class DataBinding {
  name: string = 'Angular';
  topic: string = 'Data Binding';
  imageUrl: string =
    'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Angular_gradient.png/1024px-Angular_gradient.png';
  random: string = '';

  onSave() {
    alert('Données sauvegardées avec succès !');
  }
  onChange() {
    alert('Le contenu a changé.');
  }
}
