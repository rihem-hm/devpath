import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Course, CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {
  courses: Course[] = [];
  searchTerm = '';
  selectedCategory = 'All';
  selectedLevel = 'All';

  categories = [
    'All',
    'HTML / CSS',
    'JavaScript',
    'Angular',
    'TypeScript',
    'Programming',
    'Database'
  ];

  levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  constructor(public coursesService: CoursesService) {
    this.courses = this.coursesService.getCourses();
  }

  get filteredCourses(): Course[] {
    return this.courses.filter(course => {
      const matchesSearch =
        course.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesCategory =
        this.selectedCategory === 'All' ||
        course.category === this.selectedCategory;

      const matchesLevel =
        this.selectedLevel === 'All' ||
        course.level === this.selectedLevel;

      return matchesSearch && matchesCategory && matchesLevel;
    });
  }

  isEnrolled(courseId: string): boolean {
    return this.coursesService.isEnrolled(courseId);
  }

  enrollCourse(courseId: string): void {
    this.coursesService.enrollCourse(courseId);
  }

  unenrollCourse(courseId: string): void {
    const confirmed = confirm('Are you sure you want to leave this course?');

    if (confirmed) {
      this.coursesService.unenrollCourse(courseId);
    }
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.selectedLevel = 'All';
  }
}