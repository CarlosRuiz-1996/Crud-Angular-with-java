import { Routes } from '@angular/router';
import { TasksComponent } from './tasks/tasks-component/tasks-component';
import { AboutComponent } from './about-component/about-component';
import { StatusComponent } from './status/status-component/status-component';

export const routes: Routes = [
  {path:'tasks',component:TasksComponent},
  {path: '', redirectTo: 'tasks', pathMatch: 'full'},
  {path:'about',component:AboutComponent},
  {path:'status',component:StatusComponent},
];
