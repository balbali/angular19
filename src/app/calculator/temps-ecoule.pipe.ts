import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tempsEcoule',
  standalone: true,
  pure: false, // Important : rendre le pipe impur pour qu'il se mette à jour
})
export class TempsEcoulePipe implements PipeTransform {
  transform(timestamp: number | null): string {
    if (!timestamp) return 'Jamais';

    const maintenant = Date.now();
    const differenceSecondes = Math.floor((maintenant - timestamp) / 1000);

    if (differenceSecondes < 0) return 'Maintenant';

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
  }
}
