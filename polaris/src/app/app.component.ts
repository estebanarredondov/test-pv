import { Component } from '@angular/core';
import { AppShellComponent } from './shared/components/layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppShellComponent],
  template: '<app-shell></app-shell>'
})
export class AppComponent {}
