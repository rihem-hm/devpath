import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';

interface QuizQuestion {
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizResult {
  category: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: string;
}

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './quiz.component.html',
  styleUrl: './quiz.component.css'
})
export class QuizComponent {
  Math = Math;

  categories = [
    'All',
    'HTML / CSS',
    'JavaScript',
    'Angular',
    'TypeScript',
    'Responsive Design',
    'Advanced JavaScript',
    'Java',
    'Python',
    'SQL'
  ];

  selectedCategory = 'All';
  currentQuestion = 0;
  selectedAnswer = -1;
  answerChecked = false;
  quizFinished = false;
  score = 0;
  questionsAnswered = 0;

  questions: QuizQuestion[] = [
    // HTML / CSS
    {
      category: 'HTML / CSS',
      question: 'What does HTML stand for?',
      options: ['Hyper Text Markup Language', 'High Text Machine Language', 'Home Tool Markup Language', 'Hyperlinks Text Management Language'],
      correctAnswer: 0,
      explanation: 'HTML means HyperText Markup Language.'
    },
    {
      category: 'HTML / CSS',
      question: 'Which tag is used for the largest heading?',
      options: ['<heading>', '<h6>', '<h1>', '<head>'],
      correctAnswer: 2,
      explanation: 'The h1 element represents the highest-level heading.'
    },
    {
      category: 'HTML / CSS',
      question: 'Which CSS property changes text color?',
      options: ['font-style', 'color', 'background', 'text-size'],
      correctAnswer: 1,
      explanation: 'The color property changes the foreground text color.'
    },
    {
      category: 'HTML / CSS',
      question: 'Which HTML attribute specifies an image source?',
      options: ['href', 'link', 'src', 'alt'],
      correctAnswer: 2,
      explanation: 'The src attribute specifies the image file location.'
    },
    {
      category: 'HTML / CSS',
      question: 'Which CSS layout system is one-dimensional?',
      options: ['Grid', 'Flexbox', 'Table', 'Float'],
      correctAnswer: 1,
      explanation: 'Flexbox is designed for one-dimensional layouts.'
    },

    // JavaScript
    {
      category: 'JavaScript',
      question: 'Which keyword declares a block-scoped variable?',
      options: ['var', 'let', 'define', 'dim'],
      correctAnswer: 1,
      explanation: 'let declares a block-scoped variable.'
    },
    {
      category: 'JavaScript',
      question: 'Which symbol is used for strict equality?',
      options: ['==', '=', '===', '!='],
      correctAnswer: 2,
      explanation: '=== compares both value and type.'
    },
    {
      category: 'JavaScript',
      question: 'How do you write a function?',
      options: ['function myFunction()', 'func myFunction()', 'create myFunction()', 'method myFunction()'],
      correctAnswer: 0,
      explanation: 'The function keyword declares a function.'
    },
    {
      category: 'JavaScript',
      question: 'Which method adds an element to the end of an array?',
      options: ['pop()', 'shift()', 'push()', 'unshift()'],
      correctAnswer: 2,
      explanation: 'push() adds one or more elements to the end.'
    },
    {
      category: 'JavaScript',
      question: 'Which method converts JSON text into an object?',
      options: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'JSON.object()'],
      correctAnswer: 1,
      explanation: 'JSON.parse() converts JSON text into a JavaScript value.'
    },

    // Angular
    {
      category: 'Angular',
      question: 'Angular is mainly used to build what?',
      options: ['Operating systems', 'Web applications', 'Databases', 'Image files'],
      correctAnswer: 1,
      explanation: 'Angular is a framework for building web applications.'
    },
    {
      category: 'Angular',
      question: 'Which decorator defines an Angular component?',
      options: ['@Injectable', '@NgModule', '@Component', '@Pipe'],
      correctAnswer: 2,
      explanation: '@Component provides metadata for an Angular component.'
    },
    {
      category: 'Angular',
      question: 'Which directive repeats elements?',
      options: ['@if', '@for', '@switch', '@let'],
      correctAnswer: 1,
      explanation: '@for is Angular control flow for repeating content.'
    },
    {
      category: 'Angular',
      question: 'Which file commonly defines application routes?',
      options: ['app.routes.ts', 'index.html', 'styles.css', 'package.json'],
      correctAnswer: 0,
      explanation: 'In this project, app.routes.ts defines the routes.'
    },
    {
      category: 'Angular',
      question: 'What does a service commonly provide?',
      options: ['Shared application logic and data', 'HTML headings', 'CSS colors only', 'Browser history only'],
      correctAnswer: 0,
      explanation: 'Services help share logic and data across components.'
    },

    // TypeScript
    {
      category: 'TypeScript',
      question: 'TypeScript is a superset of which language?',
      options: ['Java', 'Python', 'JavaScript', 'C++'],
      correctAnswer: 2,
      explanation: 'TypeScript builds on JavaScript with static typing.'
    },
    {
      category: 'TypeScript',
      question: 'Which keyword defines an interface?',
      options: ['class', 'interface', 'typeclass', 'implements'],
      correctAnswer: 1,
      explanation: 'The interface keyword defines an interface.'
    },
    {
      category: 'TypeScript',
      question: 'Which type represents true or false?',
      options: ['string', 'number', 'boolean', 'object'],
      correctAnswer: 2,
      explanation: 'boolean represents true or false values.'
    },
    {
      category: 'TypeScript',
      question: 'Which symbol indicates an optional property?',
      options: ['!', '?', '#', '&'],
      correctAnswer: 1,
      explanation: 'A question mark marks an optional property.'
    },
    {
      category: 'TypeScript',
      question: 'Which command compiles TypeScript?',
      options: ['tsc', 'ngserve', 'npmstart', 'node-ts'],
      correctAnswer: 0,
      explanation: 'tsc is the TypeScript compiler command.'
    },

    // Responsive Design
    {
      category: 'Responsive Design',
      question: 'What is responsive web design?',
      options: ['A website that adapts to screen sizes', 'A website with animations only', 'A website without CSS', 'A desktop-only website'],
      correctAnswer: 0,
      explanation: 'Responsive design adapts layouts to different screens.'
    },
    {
      category: 'Responsive Design',
      question: 'Which CSS feature applies styles at certain screen widths?',
      options: ['@import', '@media', '@font-face', '@keyframes'],
      correctAnswer: 1,
      explanation: '@media lets CSS respond to device conditions.'
    },
    {
      category: 'Responsive Design',
      question: 'What does mobile-first mean?',
      options: ['Design for mobile first', 'Ignore mobile devices', 'Use only mobile browsers', 'Build desktop first'],
      correctAnswer: 0,
      explanation: 'Mobile-first starts with small screens and scales up.'
    },
    {
      category: 'Responsive Design',
      question: 'Which unit is relative to the viewport width?',
      options: ['px', 'vw', 'pt', 'cm'],
      correctAnswer: 1,
      explanation: 'vw is a percentage of the viewport width.'
    },
    {
      category: 'Responsive Design',
      question: 'Which meta tag helps mobile viewport scaling?',
      options: ['description', 'viewport', 'author', 'keywords'],
      correctAnswer: 1,
      explanation: 'The viewport meta tag controls the layout viewport.'
    },

    // Advanced JavaScript
    {
      category: 'Advanced JavaScript',
      question: 'What is a closure?',
      options: ['A function with access to its outer scope', 'A CSS selector', 'A loop type', 'An HTML element'],
      correctAnswer: 0,
      explanation: 'A closure retains access to its lexical environment.'
    },
    {
      category: 'Advanced JavaScript',
      question: 'Which object represents eventual completion of an async operation?',
      options: ['Array', 'Promise', 'Map', 'Date'],
      correctAnswer: 1,
      explanation: 'A Promise represents eventual success or failure.'
    },
    {
      category: 'Advanced JavaScript',
      question: 'Which keyword waits for a Promise inside an async function?',
      options: ['wait', 'defer', 'await', 'pause'],
      correctAnswer: 2,
      explanation: 'await pauses the async function until the Promise settles.'
    },
    {
      category: 'Advanced JavaScript',
      question: 'Which array method creates a new transformed array?',
      options: ['forEach()', 'map()', 'push()', 'pop()'],
      correctAnswer: 1,
      explanation: 'map() returns a new array from callback results.'
    },
    {
      category: 'Advanced JavaScript',
      question: 'What does try/catch help with?',
      options: ['Handling errors', 'Styling elements', 'Creating classes only', 'Sorting arrays'],
      correctAnswer: 0,
      explanation: 'try/catch handles exceptions.'
    },

    // Java
    {
      category: 'Java',
      question: 'Which keyword defines a class in Java?',
      options: ['object', 'class', 'struct', 'define'],
      correctAnswer: 1,
      explanation: 'The class keyword declares a Java class.'
    },
    {
      category: 'Java',
      question: 'Which method is the usual Java program entry point?',
      options: ['start()', 'run()', 'main()', 'init()'],
      correctAnswer: 2,
      explanation: 'The main method is the standard application entry point.'
    },
    {
      category: 'Java',
      question: 'Which type stores whole numbers?',
      options: ['int', 'boolean', 'char', 'String'],
      correctAnswer: 0,
      explanation: 'int stores 32-bit signed integer values.'
    },
    {
      category: 'Java',
      question: 'Which keyword creates an object?',
      options: ['this', 'new', 'class', 'static'],
      correctAnswer: 1,
      explanation: 'new creates an object instance.'
    },
    {
      category: 'Java',
      question: 'Which concept allows a class to inherit another class?',
      options: ['Encapsulation', 'Inheritance', 'Compilation', 'Casting'],
      correctAnswer: 1,
      explanation: 'Inheritance lets a class extend another class.'
    },

    // Python
    {
      category: 'Python',
      question: 'Which symbol starts a comment in Python?',
      options: ['//', '#', '<!--', '/*'],
      correctAnswer: 1,
      explanation: 'The hash symbol starts a single-line Python comment.'
    },
    {
      category: 'Python',
      question: 'Which function displays output?',
      options: ['echo()', 'write()', 'print()', 'show()'],
      correctAnswer: 2,
      explanation: 'print() displays output.'
    },
    {
      category: 'Python',
      question: 'Which data type stores an ordered mutable collection?',
      options: ['list', 'tuple', 'int', 'bool'],
      correctAnswer: 0,
      explanation: 'A list is ordered and mutable.'
    },
    {
      category: 'Python',
      question: 'Which keyword defines a function?',
      options: ['function', 'def', 'func', 'method'],
      correctAnswer: 1,
      explanation: 'The def keyword defines a function.'
    },
    {
      category: 'Python',
      question: 'Which operator is used for exponentiation?',
      options: ['^', '**', '//', '%'],
      correctAnswer: 1,
      explanation: '** is the exponentiation operator.'
    },

    // SQL
    {
      category: 'SQL',
      question: 'What does SQL stand for?',
      options: ['Structured Query Language', 'Simple Question Logic', 'System Query Link', 'Sequential Query List'],
      correctAnswer: 0,
      explanation: 'SQL means Structured Query Language.'
    },
    {
      category: 'SQL',
      question: 'Which command retrieves data?',
      options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
      correctAnswer: 2,
      explanation: 'SELECT retrieves data from tables.'
    },
    {
      category: 'SQL',
      question: 'Which clause filters rows?',
      options: ['ORDER BY', 'WHERE', 'GROUP BY', 'JOIN'],
      correctAnswer: 1,
      explanation: 'WHERE filters rows based on a condition.'
    },
    {
      category: 'SQL',
      question: 'Which command adds a new row?',
      options: ['INSERT', 'SELECT', 'DROP', 'ALTER'],
      correctAnswer: 0,
      explanation: 'INSERT adds new rows to a table.'
    },
    {
      category: 'SQL',
      question: 'Which keyword sorts query results?',
      options: ['SORT', 'ORDER BY', 'ARRANGE', 'FILTER'],
      correctAnswer: 1,
      explanation: 'ORDER BY sorts the result set.'
    }
  ];

  constructor(private coursesService: CoursesService) {}

  get filteredQuestions(): QuizQuestion[] {
    if (this.selectedCategory === 'All') {
      return this.questions;
    }

    return this.questions.filter(
      question => question.category === this.selectedCategory
    );
  }

  get currentQuizQuestion(): QuizQuestion | undefined {
    return this.filteredQuestions[this.currentQuestion];
  }

  get totalQuestions(): number {
    return this.filteredQuestions.length;
  }

  get progress(): number {
    if (this.totalQuestions === 0) {
      return 0;
    }

    return Math.round(
      ((this.currentQuestion + (this.answerChecked ? 1 : 0)) /
      this.totalQuestions) * 100
    );
  }

  get percentage(): number {
    if (this.totalQuestions === 0) {
      return 0;
    }

    return Math.round((this.score / this.totalQuestions) * 100);
  }

  get resultMessage(): string {
    if (this.percentage === 100) {
      return 'Perfect score! Excellent work!';
    }

    if (this.percentage >= 70) {
      return 'Great job! Keep improving!';
    }

    if (this.percentage >= 50) {
      return 'Good effort! Keep practicing!';
    }

    return 'Keep learning. You can do better!';
  }

  changeCategory(category: string): void {
    this.selectedCategory = category;
    this.restartQuiz();
  }

  selectAnswer(index: number): void {
    if (this.answerChecked || this.quizFinished) {
      return;
    }

    this.selectedAnswer = index;
  }

  checkAnswer(): void {
    if (this.selectedAnswer === -1 || this.answerChecked) {
      return;
    }

    this.answerChecked = true;
    this.questionsAnswered++;

    if (this.selectedAnswer === this.currentQuizQuestion?.correctAnswer) {
      this.score++;
    }
  }

  nextQuestion(): void {
    if (!this.answerChecked) {
      return;
    }

    if (this.currentQuestion < this.totalQuestions - 1) {
      this.currentQuestion++;
      this.selectedAnswer = -1;
      this.answerChecked = false;
    } else {
      this.finishQuiz();
    }
  }

  finishQuiz(): void {
    this.quizFinished = true;

    const result: QuizResult = {
      category: this.selectedCategory,
      score: this.score,
      totalQuestions: this.totalQuestions,
      percentage: this.percentage,
      date: new Date().toISOString()
    };

    this.coursesService.saveQuizResult(result);
  }

  restartQuiz(): void {
    this.currentQuestion = 0;
    this.selectedAnswer = -1;
    this.answerChecked = false;
    this.quizFinished = false;
    this.score = 0;
    this.questionsAnswered = 0;
  }
}