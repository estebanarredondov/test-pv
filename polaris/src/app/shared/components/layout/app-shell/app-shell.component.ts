import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { LoadingComponent } from '../../loading/loading.component';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    CommonModule,
    LoadingComponent,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './app-shell.component.html',
  styleUrls: ['./app-shell.component.css']
})
export class AppShellComponent {
  isDevMode = !environment.production;
  appName = 'Polaris';
}
