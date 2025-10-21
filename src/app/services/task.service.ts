import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';


@Injectable({
    providedIn :'root'
})

export class TaskService{
    private apiUrl="http://localhost:8083/api/task";
    constructor(private http:HttpClient){}

    addTask(task:Task):Observable<Task>{
        return this.http.post<Task>(`${this.apiUrl}/create-task`,task);
    }
    getTasks(): Observable<Task[]> {
        return this.http.get<Task[]>(this.apiUrl);
}
    }
