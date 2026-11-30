import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Course, CoursesService } from '../../services/courses.service';

interface LearningCourse extends Course {
  progress: number;
  completedLessons: number;
}

@Component({
  selector: 'app-my-learning',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './my-learining.component.html',
  styleUrl: './my-learining.component.css'
})
export class MyLearningComponent {

  constructor(public coursesService: CoursesService) {}

  get enrolledCourses(): LearningCourse[] {
    const enrolledIds = this.coursesService.getEnrolledCourseIds();

    return this.coursesService.getCourses()
      .filter(course => enrolledIds.includes(course.id))
      .map(course => {
        const completed = this.coursesService
          .getCompletedLessons(course.id)
          .filter(Boolean).length;

        return {
          ...course,
          completedLessons: completed,
          progress: this.coursesService.getProgressPercentage(course.id)
        };
      });
  }

  get totalCourses(): number {
    return this.enrolledCourses.length;
  }

  get completedCourses(): number {
    return this.enrolledCourses.filter(course => course.progress === 100).length;
  }

  get totalCompletedLessons(): number {
    return this.enrolledCourses.reduce(
      (total, course) => total + course.completedLessons,
      0
    );
  }

  get overallProgress(): number {
    if (this.totalCourses === 0) {
      return 0;
    }

    const totalLessons = this.enrolledCourses.reduce(
      (total, course) => total + course.lessons,
      0
    );

    return totalLessons === 0
      ? 0
      : Math.round((this.totalCompletedLessons / totalLessons) * 100);
  }
}