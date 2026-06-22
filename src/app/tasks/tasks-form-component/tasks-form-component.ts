import { ChangeDetectionStrategy, Component, inject, type AfterViewInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ZardInputDirective } from '../../shared/components/input/input.directive';
import { ZardSelectItemComponent } from '../../shared/components/select/select-item.component';
import { ZardSelectComponent } from '../../shared/components/select/select.component';
import { Z_MODAL_DATA } from '../../shared/components/dialog/dialog.service';
import { StatusService } from '@/status/services/status-service';

@Component({
  selector: 'app-tasks-form-component',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ZardInputDirective,
    ZardSelectComponent,
    ZardSelectItemComponent,
  ],
  templateUrl: './tasks-form-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksFormComponent {
  private zData: Task = inject(Z_MODAL_DATA);
  statuses: Status[] = [];

  private statusService = inject(StatusService);

  form = new FormGroup({
    id: new FormControl(0),
    name: new FormControl('', { nonNullable: true }),
    description: new FormControl('', { nonNullable: true }),
    dateDead: new FormControl('', { nonNullable: true }),
    statusId: new FormControl(0, { nonNullable: true }),
    status: new FormControl('', { nonNullable: true }),
  });

  ngOnInit() {
    this.statusService.getStatus().subscribe({
      next: (status) => {
        this.statuses = status;

        if (this.zData) {
          this.form.patchValue({
            id: this.zData.id ??0,
            name: this.zData.name,
            description: this.zData.description,
            dateDead: this.zData.dateDead?.split('T')[0],
            status: this.zData.status,
            statusId: this.zData.statusId,
          });
        }
      },
      error: (error) => {
        console.log(error);
      },
    });
  }




  changeStatus(statusName: string) {
    console.log('entra')
    const status = this.statuses.find((x) => x.name === statusName);
    console.log(status)
    this.form.patchValue({
      statusId: status?.id ?? 0,
    });
  }
}
