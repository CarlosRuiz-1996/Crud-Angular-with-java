import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { baseTasksURL } from '@/api/apis';
@Injectable({
  providedIn: 'root',
})
export class TaskService {

  private http = inject(HttpClient)

  getTasks():Observable<Task[]>{
    return this.http.get<Task[]>(baseTasksURL);
  }

  saveTask(task:Task):Observable<Object>{
    return this.http.post<Task>(baseTasksURL,task);
  }

  updateTask(task:Task):Observable<Object>{
    return this.http.put<Task>(baseTasksURL,task);
  }

  deleteTask(id:number):Observable<Object>{
    return this.http.delete<Task>(baseTasksURL+id);
  }
}
