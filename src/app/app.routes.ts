import { Routes } from '@angular/router';
import { UtilisateurComponent } from './utilisateur/utilisateur';
import { AttributesDirectives } from './attributes-directives/attributes-directives';
import { Calculator } from './calculator/calculator';
import { DirectivesComponent } from './directives/directives';
import { ConverterComponent } from './exemple-change/exemple-change';
import { LinkedSignals } from './linked-signals/linked-signals';
import { MultiplicationTable } from './multiplication-table/multiplication-table';
import { Signals } from './signals/signals';
import { StructuralDirectivesNgforVsFor } from './structural-directives-ngfor-vs-for/structural-directives-ngfor-vs-for';
import { StructuralDirectivesNgifVsIf } from './structural-directives-ngif-vs-if/structural-directives-ngif-vs-if';
import { StructuralDirectivesNgswitchVsSwitch } from './structural-directives-ngswitch-vs-switch/structural-directives-ngswitch-vs-switch';
import { TableDeMultiplication10Component } from './table-de-multiplication-10/table-de-multiplication-10';
import { TableDeMultiplication } from './table-de-multiplication/table-de-multiplication';
import { PageNotFound } from './page-not-found/page-not-found';
import { DataBinding } from './data-binding/data-binding';

export const routes: Routes = [
    { path: '', redirectTo: '/utilisateur', pathMatch: 'full' },
    { path: 'utilisateur', component: UtilisateurComponent },
    { path: 'signals', component: Signals },
    { path: 'directives', component: DirectivesComponent },
    { path: 'structural-directives-ngif-vs-if', component: StructuralDirectivesNgifVsIf },
    { path: 'structural-directives-ngfor-vs-for', component: StructuralDirectivesNgforVsFor },
    { path: 'structural-directives-ngswitch-vs-switch', component: StructuralDirectivesNgswitchVsSwitch },
    { path: 'attributes-directives', component: AttributesDirectives },
    { path: 'table-de-multiplication', component: TableDeMultiplication },
    { path: 'table-de-multiplication-10', component: TableDeMultiplication10Component },
    { path: 'multiplication-table', component: MultiplicationTable },
    { path: 'calculator', component: Calculator },
    { path: 'linked-signals', component: LinkedSignals },
    { path: 'converter', component: ConverterComponent },
    { path: 'exemple-change', component: ConverterComponent },
    { path: 'data-binding', component: DataBinding },
    { path: 'table-de-multiplication-10', component: TableDeMultiplication10Component },
    { path: 'table-de-multiplication', component: TableDeMultiplication },
    { path: 'multiplication-table', component: MultiplicationTable },
    {  path: 'utilisateur', component: UtilisateurComponent} ,
       {  path: 'utilisateur', component: UtilisateurComponent} ,  
        {  path: 'utilisateur', component: UtilisateurComponent} , //modification
    { path: 'app-page-not-found', component: PageNotFound },
     { path: '**', component: PageNotFound }
   
];
