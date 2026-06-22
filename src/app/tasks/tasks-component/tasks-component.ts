import { ZardDialogService } from './../../shared/components/dialog/dialog.service';
import { ZardDialogImports } from './../../shared/components/dialog/dialog.imports';
import { TaskService } from './../services/task-service';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { TaskCardComponent } from '../task-card-component/task-card-component';
import { ZardButtonComponent } from '@/shared/components/button';
import { TasksFormComponent } from '../tasks-form-component/tasks-form-component';

@Component({
  selector: 'app-tasks-component',
  imports: [TaskCardComponent, ZardButtonComponent],
  templateUrl: './tasks-component.html',
})
export class TasksComponent {
  tasks!: Task[];

  private taskService = inject(TaskService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.getTask();
  }

  getTask() {
    this.taskService.getTasks().subscribe(
      (tasks) => {
        this.tasks = tasks;
        this.cdr.detectChanges();
      },
      (error) => {
        console.log(error);
      },
    );
  }
  onSubmit(task: Task) {

    const payload: Task = {
      ...task,
      dateDead: task.dateDead + 'T00:00:00'
    };
    // console.log(payload);
    this.taskService.saveTask(payload).subscribe(
      (response) => {
        this.getTask();
      },
      (error) => {
        console.error('Error adding product:', error);
      },
    );
  }

  //dialog:
  private dialogService = inject(ZardDialogService);
  openDialog() {
    this.dialogService.create({
      zTitle: 'Crear Task',
      zDescription: 'Agrega tarea',
      zWidth: '425px',
      zOkText: 'Save Task',
      zContent: TasksFormComponent,
      zCustomClasses: 'dark',
      zOnOk: (instance) => {
        this.onSubmit(instance.form.getRawValue());
        // console.log('Form submitted:', instance.form.value);
      },
    });
  }

  recibirMensaje() {
    this.getTask();
  }
}
