import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'devpath';

  ngOnInit(): void {
    this.applyTheme();
  }

  applyTheme(): void {
    try {
      const savedSettings = localStorage.getItem('devpath-settings');
      const settings = savedSettings ? JSON.parse(savedSettings) : {};

      document.body.classList.toggle(
        'dark-mode',
        settings.darkMode === true
      );
    } catch {
      document.body.classList.remove('dark-mode');
    }
  }
}