import { StatusService } from '@/status/services/status-service';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { ZardCardComponent } from '@/shared/components/card/card.component';
import { ZardButtonComponent } from '@/shared/components/button';
import { ZardDialogService } from '@/shared/components/dialog';
import { FormStatusComponent } from '../form-status-component/form-status-component';

@Component({
  selector: 'app-status-component',
  standalone: true,
  imports: [ZardCardComponent, ZardButtonComponent],
  templateUrl: './status-component.html',
})
export class StatusComponent {
  statuses!: Status[];
  private statusService = inject(StatusService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.getStatus();
  }

  getStatus(): void {
    this.statusService.getStatus().subscribe(
      (statuses) => {
        this.statuses = statuses;
        this.cdr.detectChanges();
        // console.log(this.statuses);
      },
      (error) => {
        console.error(error);
      },
    );
  }


  private dialog = inject(ZardDialogService);

  onSubmit(status:Status){
    this.statusService.addStatus(status).subscribe((response)=>{
    this.getStatus();
    }, (error)=>{
      console.error('Error adding product:', error);
    });
  }

  openDialog() {
    this.dialog.create({
      zTitle: 'Crear status',
      zDescription: 'Agrega status para las tareas',
      zWidth: '425px',
      zOkText: 'Save changes',
      zContent: FormStatusComponent,
       zCustomClasses: 'dark',
       zOnOk: instance => {

        this.onSubmit(instance.form.getRawValue())
        // console.log('Form submitted:', instance.form.value);
      },
    });
  }
}




