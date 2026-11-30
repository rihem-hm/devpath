import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface AppSettings {
  notifications: boolean;
  darkMode: boolean;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent implements OnInit {
  notifications = true;
  darkMode = false;

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    try {
      const saved = localStorage.getItem('devpath-settings');

      if (saved) {
        const settings = JSON.parse(saved) as Partial<AppSettings>;
        this.notifications = settings.notifications ?? true;
        this.darkMode = settings.darkMode ?? false;
      }
    } catch {
      this.notifications = true;
      this.darkMode = false;
    }

    this.applyTheme();
  }

  applyTheme(): void {
    document.body.classList.toggle('dark-mode', this.darkMode);
  }

  saveSettings(): void {
    const settings: AppSettings = {
      notifications: this.notifications,
      darkMode: this.darkMode
    };

    localStorage.setItem('devpath-settings', JSON.stringify(settings));
    this.applyTheme();
  }

  resetSettings(): void {
    const confirmed = confirm('Reset all settings to default?');

    if (!confirmed) {
      return;
    }

    this.notifications = true;
    this.darkMode = false;
    this.saveSettings();
  }
}