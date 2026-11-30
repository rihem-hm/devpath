import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';

interface Achievement {
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress: number;
}

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './achievements.component.html',
  styleUrl: './achievements.component.css'
})
export class AchievementsComponent {
  constructor(public coursesService: CoursesService) {}

  get enrolledCourses(): string[] {
    return this.coursesService.getEnrolledCourseIds();
  }

  get completedLessons(): number {
    return this.enrolledCourses.reduce((total, id) => {
      return total + this.coursesService
        .getCompletedLessons(id)
        .filter(Boolean).length;
    }, 0);
  }

  get completedCourses(): number {
    return this.enrolledCourses.filter(id => {
      return this.coursesService.getProgressPercentage(id) === 100;
    }).length;
  }

  get quizResults(): any[] {
    return this.coursesService.getQuizResults();
  }

  get perfectQuizzes(): number {
    return this.quizResults.filter(result => result.percentage === 100).length;
  }

  get achievements(): Achievement[] {
    const quizCount = this.quizResults.length;
    const enrolledCount = this.enrolledCourses.length;

    return [
      {
        title: 'First Step',
        description: 'Enroll in your first course.',
        icon: '🚀',
        unlocked: enrolledCount >= 1,
        progress: Math.min(enrolledCount, 1) * 100
      },
      {
        title: 'Getting Started',
        description: 'Complete your first lesson.',
        icon: '📖',
        unlocked: this.completedLessons >= 1,
        progress: Math.min(this.completedLessons, 1) * 100
      },
      {
        title: 'Learning Enthusiast',
        description: 'Complete 10 lessons.',
        icon: '🔥',
        unlocked: this.completedLessons >= 10,
        progress: Math.min(this.completedLessons / 10, 1) * 100
      },
      {
        title: 'Course Master',
        description: 'Complete one entire course.',
        icon: '🎓',
        unlocked: this.completedCourses >= 1,
        progress: Math.min(this.completedCourses, 1) * 100
      },
      {
        title: 'Quiz Beginner',
        description: 'Complete your first quiz.',
        icon: '✏️',
        unlocked: quizCount >= 1,
        progress: Math.min(quizCount, 1) * 100
      },
      {
        title: 'Quiz Master',
        description: 'Complete five quizzes.',
        icon: '🏅',
        unlocked: quizCount >= 5,
        progress: Math.min(quizCount / 5, 1) * 100
      },
      {
        title: 'Perfect Score',
        description: 'Get 100% in a quiz.',
        icon: '💯',
        unlocked: this.perfectQuizzes >= 1,
        progress: Math.min(this.perfectQuizzes, 1) * 100
      }
    ];
  }

  get unlockedCount(): number {
    return this.achievements.filter(item => item.unlocked).length;
  }

  get totalAchievements(): number {
    return this.achievements.length;
  }

  get achievementProgress(): number {
    return Math.round((this.unlockedCount / this.totalAchievements) * 100);
  }
}