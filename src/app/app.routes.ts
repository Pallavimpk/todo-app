import { Routes } from '@angular/router';
import { CreateTaskComponent } from './components/create-task/create-task.component';
import { TaskListComponent } from './components/task-list/task-list.component';

export const routes: Routes = [
    {path :'',redirectTo :'create-task',pathMatch :'full'},
    {path :'create-task',component:CreateTaskComponent},
    { path: 'tasks', component: TaskListComponent},
];
