import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { AppHeader } from './app-header/app-header';
import { AppLearning } from './app-learning/app-learning';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatExpansionModule, AppHeader, AppLearning],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('learning-tracker');
}