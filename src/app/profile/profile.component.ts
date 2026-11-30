import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../services/courses.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  name = '';
  email = '';
  bio = '';
  isEditing = false;

  private originalProfile = {
    name: '',
    email: '',
    bio: ''
  };

  constructor(public coursesService: CoursesService) {
    this.loadProfile();
  }

  loadProfile(): void {
    this.name = localStorage.getItem('devpath-name') || 'Student';
    this.email = localStorage.getItem('devpath-email') || '';
    this.bio = localStorage.getItem('devpath-bio') ||
      'DSI Student | Future Developer';

    this.saveOriginalProfile();
  }

  saveOriginalProfile(): void {
    this.originalProfile = {
      name: this.name,
      email: this.email,
      bio: this.bio
    };
  }

  get totalCourses(): number {
    return this.coursesService.getEnrolledCourseIds().length;
  }

  get completedLessons(): number {
    const ids = this.coursesService.getEnrolledCourseIds();

    return ids.reduce((total, id) => {
      return total + this.coursesService
        .getCompletedLessons(id)
        .filter(Boolean).length;
    }, 0);
  }

  get quizResults(): any[] {
    return this.coursesService.getQuizResults();
  }

  get quizzesCompleted(): number {
    return this.quizResults.length;
  }

  get bestScore(): number {
    if (this.quizResults.length === 0) {
      return 0;
    }

    return Math.max(
      ...this.quizResults.map(result => Number(result.percentage) || 0)
    );
  }

  get initial(): string {
    return this.name.trim().charAt(0).toUpperCase() || 'S';
  }

  startEditing(): void {
    this.saveOriginalProfile();
    this.isEditing = true;
  }

  cancelEditing(): void {
    this.name = this.originalProfile.name;
    this.email = this.originalProfile.email;
    this.bio = this.originalProfile.bio;
    this.isEditing = false;
  }

  saveProfile(): void {
    this.name = this.name.trim();
    this.email = this.email.trim();
    this.bio = this.bio.trim();

    if (!this.name || !this.email) {
      alert('Please enter your name and email.');
      return;
    }

    localStorage.setItem('devpath-name', this.name);
    localStorage.setItem('devpath-email', this.email);
    localStorage.setItem('devpath-bio', this.bio);

    this.saveOriginalProfile();
    this.isEditing = false;

    alert('Profile updated successfully!');
  }
}