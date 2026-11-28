import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './components/footer/footer.component';
import { NavBarComponent } from './components/navBar/navBar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavBarComponent, FooterComponent],
  template: `<app-navbar />
    <router-outlet />
    <app-footer />`,
  styleUrl: './app.css',
})
export class AppComponent {}
