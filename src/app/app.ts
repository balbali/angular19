import { Component, Directive, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UtilisateurComponent } from './utilisateur/utilisateur';
import { DataBinding } from './data-binding/data-binding';
import { DirectivesComponent } from './directives/directives';
import { StructuralDirectivesNgifVsIf } from './structural-directives-ngif-vs-if/structural-directives-ngif-vs-if';
import { StructuralDirectivesNgforVsFor } from './structural-directives-ngfor-vs-for/structural-directives-ngfor-vs-for';
import { StructuralDirectivesNgswitchVsSwitch } from './structural-directives-ngswitch-vs-switch/structural-directives-ngswitch-vs-switch';
import { AttributesDirectives } from './attributes-directives/attributes-directives';
import { Signals } from './signals/signals';
import { TableDeMultiplication } from './table-de-multiplication/table-de-multiplication';
import { TableDeMultiplication10Component } from './table-de-multiplication-10/table-de-multiplication-10';
import { MultiplicationTable } from './multiplication-table/multiplication-table';
import { Calculator } from './calculator/calculator';
import { LinkedSignals } from './linked-signals/linked-signals';
import { ConverterComponent} from './exemple-change/exemple-change';
import { CurrencyPipe } from '@angular/common';
import { PageNotFound } from './page-not-found/page-not-found';
import { provideHttpClient, withFetch } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    UtilisateurComponent,
    DataBinding,
    DirectivesComponent,
    StructuralDirectivesNgifVsIf,
    StructuralDirectivesNgforVsFor,
    StructuralDirectivesNgswitchVsSwitch,
    AttributesDirectives,
    Signals,
    TableDeMultiplication,
    TableDeMultiplication10Component,
    MultiplicationTable,
    Calculator,
    LinkedSignals,
    ConverterComponent,
    PageNotFound
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular_20_tutoriel');

}
