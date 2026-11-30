
import { Injectable } from '@angular/core';

export interface Course {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  level: string;
  duration: string;
  lessons: number;
  students: number;
  color: string;
}

export interface QuizResult {
  category: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoursesService {

  private readonly courses: Course[] = [
    {
      id: 'html-css',
      title: 'HTML & CSS Fundamentals',
      category: 'HTML / CSS',
      description: 'Learn how to create beautiful websites using HTML and CSS.',
      icon: '🌐',
      level: 'Beginner',
      duration: '6 hours',
      lessons: 6,
      students: 120,
      color: '#f97316'
    },
    {
      id: 'javascript',
      title: 'JavaScript Essentials',
      category: 'JavaScript',
      description: 'Learn JavaScript fundamentals and interactive programming.',
      icon: '⚡',
      level: 'Beginner',
      duration: '6 hours',
      lessons: 6,
      students: 100,
      color: '#eab308'
    },
    {
      id: 'angular',
      title: 'Angular Development',
      category: 'Angular',
      description: 'Build modern web applications with Angular.',
      icon: '🅰️',
      level: 'Intermediate',
      duration: '6 hours',
      lessons: 6,
      students: 85,
      color: '#dc2626'
    },
    {
      id: 'typescript',
      title: 'TypeScript Fundamentals',
      category: 'TypeScript',
      description: 'Understand types, interfaces and TypeScript programming.',
      icon: '📘',
      level: 'Intermediate',
      duration: '6 hours',
      lessons: 6,
      students: 75,
      color: '#2563eb'
    },
    {
      id: 'responsive-design',
      title: 'Responsive Web Design',
      category: 'HTML / CSS',
      description: 'Create responsive websites for mobile, tablet and desktop.',
      icon: '📱',
      level: 'Beginner',
      duration: '6 hours',
      lessons: 6,
      students: 90,
      color: '#8b5cf6'
    },
    {
      id: 'advanced-js',
      title: 'Advanced JavaScript',
      category: 'JavaScript',
      description: 'Explore advanced JavaScript concepts and techniques.',
      icon: '🚀',
      level: 'Advanced',
      duration: '6 hours',
      lessons: 6,
      students: 65,
      color: '#ca8a04'
    },
    {
      id: 'java',
      title: 'Java Programming',
      category: 'Programming',
      description: 'Learn object-oriented programming with Java.',
      icon: '☕',
      level: 'Beginner',
      duration: '6 hours',
      lessons: 6,
      students: 110,
      color: '#ea580c'
    },
    {
      id: 'python',
      title: 'Python Programming',
      category: 'Programming',
      description: 'Start programming with Python from the basics.',
      icon: '🐍',
      level: 'Beginner',
      duration: '6 hours',
      lessons: 6,
      students: 130,
      color: '#0d9488'
    },
    {
      id: 'sql',
      title: 'SQL & Databases',
      category: 'Database',
      description: 'Learn SQL queries and database management.',
      icon: '🗄️',
      level: 'Intermediate',
      duration: '6 hours',
      lessons: 6,
      students: 80,
      color: '#6366f1'
    }
  ];

  getCourses(): Course[] {
    return [...this.courses];
  }

  getCourseById(id: string): Course | undefined {
    return this.courses.find(course => course.id === id);
  }

  getEnrolledCourseIds(): string[] {
    return this.readStorage<string[]>(
      'devpath-enrolled-courses',
      []
    );
  }

  enrollCourse(id: string): void {
    const enrolled = this.getEnrolledCourseIds();

    if (!enrolled.includes(id) && this.getCourseById(id)) {
      enrolled.push(id);

      this.writeStorage(
        'devpath-enrolled-courses',
        enrolled
      );
    }
  }

  unenrollCourse(id: string): void {
    const enrolled = this.getEnrolledCourseIds()
      .filter(courseId => courseId !== id);

    this.writeStorage(
      'devpath-enrolled-courses',
      enrolled
    );
  }

  isEnrolled(id: string): boolean {
    return this.getEnrolledCourseIds().includes(id);
  }

  getCourseProgress(): Record<string, boolean[]> {
    return this.readStorage<Record<string, boolean[]>>(
      'devpath-course-progress',
      {}
    );
  }

  getCompletedLessons(courseId: string): boolean[] {
    const course = this.getCourseById(courseId);

    if (!course) {
      return [];
    }

    const progress = this.getCourseProgress();
    const savedProgress = progress[courseId];

    if (!Array.isArray(savedProgress)) {
      return Array(course.lessons).fill(false);
    }

    return Array.from(
      { length: course.lessons },
      (_, index) => savedProgress[index] === true
    );
  }

  markLessonCompleted(courseId: string, lessonIndex: number): void {
    const course = this.getCourseById(courseId);

    if (!course || lessonIndex < 0 || lessonIndex >= course.lessons) {
      return;
    }

    const progress = this.getCourseProgress();

    const completed = this.getCompletedLessons(courseId);

    completed[lessonIndex] = true;

    progress[courseId] = completed;

    this.writeStorage(
      'devpath-course-progress',
      progress
    );
  }

  getProgressPercentage(courseId: string): number {
    const completed = this.getCompletedLessons(courseId);

    if (completed.length === 0) {
      return 0;
    }

    const count = completed.filter(Boolean).length;

    return Math.round(
      (count / completed.length) * 100
    );
  }

  getQuizResults(): QuizResult[] {
    return this.readStorage<QuizResult[]>(
      'devpath-quiz-results',
      []
    );
  }

  saveQuizResult(result: QuizResult): void {
    const results = this.getQuizResults();

    results.push(result);

    this.writeStorage(
      'devpath-quiz-results',
      results
    );
  }

  private readStorage<T>(key: string, fallback: T): T {
    try {
      const value = localStorage.getItem(key);

      return value ? JSON.parse(value) as T : fallback;

    } catch (error) {
      console.error(`Unable to read ${key}`, error);
      return fallback;
    }
  }

  private writeStorage(key: string, value: unknown): void {
    try {
      localStorage.setItem(
        key,
        JSON.stringify(value)
      );

    } catch (error) {
      console.error(`Unable to save ${key}`, error);
    }
  }

}
