import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Course, CoursesService } from '../../services/courses.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  menuOpen = false;

  currentUser: { name: string; email: string } | null = null;

  constructor(
    public coursesService: CoursesService,
    private router: Router,
    private authService: AuthService
  ) {
    this.currentUser = this.authService.getCurrentUser();
  }

  get courses(): Course[] {
    return this.coursesService.getCourses();
  }

  get enrolledCourses(): Course[] {
    const enrolled = this.coursesService.getEnrolledCourseIds();
    return this.courses.filter(course => enrolled.includes(course.id));
  }

  get totalAvailableCourses(): number {
    return this.courses.length;
  }

  get completedLessons(): number {
    return this.enrolledCourses.reduce((total, course) => {
      return total + this.coursesService
        .getCompletedLessons(course.id)
        .filter(Boolean).length;
    }, 0);
  }

  get totalLessons(): number {
    return this.enrolledCourses.reduce(
      (total, course) => total + course.lessons,
      0
    );
  }

  get learningProgress(): number {
    if (this.totalLessons === 0) {
      return 0;
    }

    return Math.round((this.completedLessons / this.totalLessons) * 100);
  }

  get quizzesCompleted(): number {
    return this.coursesService.getQuizResults().length;
  }

  get recentCourses(): Course[] {
    return this.enrolledCourses.slice(0, 3);
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {
    const confirmed = confirm('Are you sure you want to log out?');

    if (confirmed) {
      this.authService.logout();
      this.currentUser = null;
      this.menuOpen = false;
      this.router.navigate(['/login']);
    }
  }
}