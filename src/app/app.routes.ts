import { Routes } from '@angular/router';
import { NotFoundPage } from './pages/about-page.component';
import { ElModawnaComponent } from './components/elModawna/elModawna.component';
import { HomeComponent } from './components/Home/Home.component';
import { WhoAreWeComponent } from './components/whoAreWe/whoAreWe.component';
import { DetailPage } from './pages/detail-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'عدسة- عالم التصوير ' },
  { path: 'blog', component: ElModawnaComponent, title: ' عدسة- عالم التصوير ' },
  { path: 'blog/:slug', component: DetailPage, title: ' عدسة- عالم التصوير' },
  { path: 'about', component: WhoAreWeComponent, title: 'عدسة- عالم التصوير' },
  { path: '**', component: NotFoundPage, title: 'عدسة- عالم التصوير' },
];
