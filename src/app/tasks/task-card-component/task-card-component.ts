import { TaskService } from './../services/task-service';
import { Component, inject, Input, EventEmitter, Output } from '@angular/core';
import { ZardCardComponent } from '@/shared/components/card/card.component';
import { ZardButtonComponent } from '@/shared/components/button';
import { ZardDialogService } from '@/shared/components/dialog';
import { TasksFormComponent } from '../tasks-form-component/tasks-form-component';

@Component({
  selector: 'app-task-card-component',
  imports: [ZardCardComponent, ZardButtonComponent],
  templateUrl: './task-card-component.html',
  exportAs: 'TaskCardComponent',
})
export class TaskCardComponent {
  @Output() enviarAviso = new EventEmitter<string>();
  @Input({ required: true }) task!: Task;
  private taskService = inject(TaskService);
  private dialogService = inject(ZardDialogService);
  editTask() {
    this.dialogService.create({
      zTitle: 'Crear Task',
      zDescription: 'Agrega tarea',
      zWidth: '425px',
      zOkText: 'Save changes',
      zContent: TasksFormComponent,
      zData: this.task,
      zCustomClasses: 'dark',
      zOnOk: (instance) => {
        this.onSubmit(instance.form.getRawValue());
      },
    });
  }

  onSubmit(task: Task) {
    const payload: Task = {
      ...task,
      dateDead: task.dateDead + 'T00:00:00',
    };
    console.log(payload);
    this.taskService.updateTask(payload).subscribe(
      (response) => {
        this.enviarAviso.emit();
      },
      (error) => {
        console.error('Error adding product:', error);
      },
    );
  }

  onDelete(){
    this.taskService.deleteTask(this.task.id??0).subscribe(
      (response) => {
        this.enviarAviso.emit();
      },
      (error) => {
        console.error('Error adding product:', error);
      },
    );
  }

  deleteTask() {
    this.dialogService.create({
      zTitle: 'Delete Task',
      zDescription: `The task ${this.task.name} will be deleted`,
      zWidth: '425px',
      zOkText: 'Delete Task',
      zContent: `
        <h1 class="flex justify-end">This action cannot be reversed</h1>
      `,
      zCustomClasses: 'dark',
      zOnOk: () => {
        this.onDelete();
      },
    });
  }
}
