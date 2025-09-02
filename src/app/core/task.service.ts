import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// creando la interface
export interface Task{
  id?: number;
  title: string;
  completed: boolean;
}

// direccion de dependencias
@Injectable({
  providedIn: 'root'
})

//programando
export class TaskService {
  private apiUrl = "http://localhost:3000/tasks";

  // para crear un objeto
  constructor(private http: HttpClient){}

  //creamos los metodos CRUD
  //devuelve todas las tareas Tasks
  getTasts(): Observable<Task[]>{
    return this.http.get<Task[]>(this.apiUrl)
  }
  //agregar una nueva tarea
  addTasks(task : Task): Observable<Task>{
    return this.http.post<Task>(this.apiUrl, task);
  }

  //actualizar tarea 
  updateTasks(task : Task): Observable<Task>{
    return this.http.put<Task>(`${this.apiUrl}/${task.id}`, task);
  }
  //eliminar tarea
  deleteTasks(id : number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  //traer los ID de una sola tarea
  getTask(id : number): Observable<Task>{
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }
}