
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course, CoursesService } from '../../services/courses.service';

interface Lesson {
  title: string;
  description: string;
  content: string;
}

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course-details.component.html',
  styleUrl: './course-details.component.css'
})
export class CourseDetailsComponent implements OnInit {

  course?: Course;
  courseId = '';

  lessons: Lesson[] = [];
  completedLessons: boolean[] = [];

  selectedLesson = -1;

  private lessonTitles: Record<string, string[]> = {

    'html-css': [
      'Introduction to HTML',
      'HTML Elements and Attributes',
      'Forms and Semantic HTML',
      'Introduction to CSS',
      'CSS Selectors and Box Model',
      'Flexbox and Final Project'
    ],

    javascript: [
      'Introduction to JavaScript',
      'Variables and Data Types',
      'Conditions and Loops',
      'Functions',
      'Arrays and Objects',
      'DOM Manipulation'
    ],

    angular: [
      'Introduction to Angular',
      'Components',
      'Templates and Data Binding',
      'Directives',
      'Services and Dependency Injection',
      'Routing and Navigation'
    ],

    typescript: [
      'Introduction to TypeScript',
      'Basic Types',
      'Variables and Functions',
      'Interfaces',
      'Classes and Objects',
      'Modules and Compilation'
    ],

    'responsive-design': [
      'Responsive Design Basics',
      'Viewport and Media Queries',
      'Mobile First Design',
      'CSS Flexbox',
      'CSS Grid',
      'Responsive Project'
    ],

    'advanced-js': [
      'Scope and Closures',
      'Callbacks',
      'Promises',
      'Async and Await',
      'ES6 Advanced Features',
      'Advanced JavaScript Project'
    ],

    java: [
      'Introduction to Java',
      'Variables and Data Types',
      'Conditions and Loops',
      'Methods',
      'Object Oriented Programming',
      'Classes and Inheritance'
    ],

    python: [
      'Introduction to Python',
      'Variables and Data Types',
      'Conditions and Loops',
      'Functions',
      'Lists and Dictionaries',
      'Python Project'
    ],

    sql: [
      'Introduction to Databases',
      'SQL Basics',
      'SELECT Queries',
      'INSERT, UPDATE and DELETE',
      'JOIN Operations',
      'Database Project'
    ]
  };

  constructor(
    private route: ActivatedRoute,
    public coursesService: CoursesService
  ) {}

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {

      this.courseId = params.get('course') ?? '';

      this.loadCourse();

    });

  }

  loadCourse(): void {

    this.course = this.coursesService.getCourseById(this.courseId);

    if (!this.course) {
      this.lessons = [];
      this.completedLessons = [];
      return;
    }

    const titles = this.lessonTitles[this.courseId] ?? [];

    this.lessons = titles.map((title, index) => ({

      title: title,

      description: `Lesson ${index + 1} of ${this.course!.title}`,

      content: this.getLessonContent(title)

    }));

    this.completedLessons =
      this.coursesService.getCompletedLessons(this.courseId);

  }

  get completedCount(): number {

    return this.completedLessons.filter(Boolean).length;

  }

  get progress(): number {

    return this.coursesService.getProgressPercentage(this.courseId);

  }

  get isEnrolled(): boolean {

    return this.coursesService.isEnrolled(this.courseId);

  }

  enroll(): void {

    this.coursesService.enrollCourse(this.courseId);

  }

  openLesson(index: number): void {

    this.selectedLesson = index;

  }

  markCompleted(index: number): void {

    this.coursesService.markLessonCompleted(this.courseId, index);

    this.completedLessons =
      this.coursesService.getCompletedLessons(this.courseId);

  }

  getLessonContent(title: string): string {

    return `In this lesson, you will learn about ${title}.

The objective is to understand the main concepts and practice them with simple examples.

Read the lesson carefully, try the examples, and mark it as completed when you finish.`;

  }

}
