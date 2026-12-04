
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Services } from './pages/services/services';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { ForgotPassword } from './pages/forget-password/forget-password';

import { WebDevelopment } from './pages/web-development/web-development';
import { Angular } from './pages/angular/angular';
import { Ecommerce } from './pages/ecommerce/ecommerce';
import { Android } from './pages/android/android';
import { Ios } from './pages/ios/ios';
import { Flutter } from './pages/flutter/flutter';
import { Seo } from './pages/seo/seo';
import { GoogleAds } from './pages/google-ads/google-ads';
import { SocialMedia } from './pages/social-media/social-media';
//for user
import { Layout } from './user/layout/layout';
import { Dashboard } from './user/dashboard/dashboard';
import { MyEnquiries } from './user/my-enquiries/my-enquiries';
import { MyProject } from './user/my-project/my-project';
import { MyProfile } from './user/my-profile/my-profile';

// Admin Components
import { DashboardComponent } from './admin/dashboard/dashboard';
import { UserComponent } from './admin/users/users';
import { ServicesComponent } from './admin/services/services';
import { ProjectsComponent } from './admin/projects/projects';
import { EnquiriesComponent } from './admin/enquiries/enquiries';
import { SettingsComponent } from './admin/settings/settings';
import { AdminLayoutComponent } from './admin/layout/admin-layout/admin-layout';
import { ChartBuilder } from './chart-builder/chart-builder';
import { userGuardGuard } from './guards/user-guard-guard';
import { UserDashboard } from './user-dashboard/user-dashboard';
// import { AdminGuard } from './admin-guard';

export const routes: Routes = [

  // Website Routes
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'services', component: Services },
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'forgot-password', component: ForgotPassword },

  { path: 'web-development', component: WebDevelopment },
  { path: 'angular', component: Angular },
  { path: 'ecommerce', component: Ecommerce },
  { path: 'android', component: Android },
  { path: 'ios', component: Ios },
  { path: 'flutter', component: Flutter },
  { path: 'google-ads', component: GoogleAds },
  { path: 'social-media', component: SocialMedia },
  { path: 'seo', component: Seo },

  // Admin Panel Routes
    {
  path: 'admin',
  component: AdminLayoutComponent,
  // canActivate: [AdminGuard],
  children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
  path: 'dashboard',
  component: DashboardComponent,
  canActivate: [authGuard]
},
      { path: 'users', component: UserComponent },
      { path: 'services', component: ServicesComponent},
      { path: 'projects', component: ProjectsComponent },
      { path: 'enquiries', component: EnquiriesComponent },
      { path: 'settings', component: SettingsComponent },
      {path: 'chart-builder', component: ChartBuilder}
    ]
  },
  //user routes
  {
  path: 'user',
  component: Layout,
  canActivate: [userGuardGuard],

  children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

    { path: 'dashboard', component: Dashboard},
    { path: 'enquiries', component: MyEnquiries },
    { path: 'projects', component: MyProject },
    { path: 'profile', component: MyProfile }
  ]
}
];
