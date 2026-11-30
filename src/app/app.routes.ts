import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CoursesComponent } from './pages/courses/courses.component';
import { CourseDetailsComponent } from './pages/course-details/course-details.component';
import { QuizComponent } from './pages/quiz/quiz.component';
import { MyLearningComponent } from './pages/my-learining/my-learining.component';
import { ProfileComponent } from './profile/profile.component';
import { AchievementsComponent } from './pages/achievements/achievements.component';
import { SettingsComponent } from './settings/settings.component';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  { path: '', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'dashboard', redirectTo: '', pathMatch: 'full' },

  { path: 'courses', component: CoursesComponent, canActivate: [authGuard] },
  { path: 'courses/:course', component: CourseDetailsComponent, canActivate: [authGuard] },
  { path: 'my-learning', component: MyLearningComponent, canActivate: [authGuard] },
  { path: 'quiz', component: QuizComponent, canActivate: [authGuard] },
  { path: 'achievements', component: AchievementsComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'settings', component: SettingsComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];