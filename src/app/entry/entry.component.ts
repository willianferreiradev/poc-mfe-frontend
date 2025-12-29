import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'financeiro-entry',
  imports: [RouterOutlet],
  template: `
    <h1>Financeiro</h1>
    <router-outlet />
  `,
})
export class EntryComponent {}
