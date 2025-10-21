import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { error } from 'node:console';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatCardModule,
  HttpClientModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.scss'
})
export class CreateTaskComponent {
    constructor(private fb: FormBuilder, private taskService: TaskService) {}

  priorities = ['LOW', 'MEDIUM', 'HIGH'];
  taskForm =this.fb.group({
    title: ['', Validators.required],
    description: [''],
    dueDate: [null],
    priority: ['MEDIUM', Validators.required],
  });

  onSubmit() {
    if (this.taskForm.valid) {
      const task: Task = {
        title: this.taskForm.value.title!,
        description: this.taskForm.value.description!,
        dueDate: this.taskForm.value.dueDate!,
        priority: this.taskForm.value.priority!,
        completed: false,
      };
      this.taskService.addTask(task).subscribe({
        next:()=>{
          alert("Task created successfully");
          this.taskForm.reset({priority:"MEDIUM"});
        },
        error:(err)=>console.error("Error creating task",err)
      })
    }
  }

}
