import { ChangeDetectionStrategy, Component, inject, type AfterViewInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';


import { ZardInputDirective } from '../../shared/components/input/input.directive';
import { Z_MODAL_DATA } from '../../shared/components/dialog/dialog.service';


@Component({
  selector: 'zard-demo-dialog-basic',
  imports: [FormsModule, ReactiveFormsModule, ZardInputDirective],
  templateUrl: './form-status-component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  exportAs: 'zardDemoDialogBasic',
})
export class FormStatusComponent implements AfterViewInit {
  private zData: Status = inject(Z_MODAL_DATA);

  form = new FormGroup({
    name: new FormControl('Pedro Duarte', { nonNullable: true }),
    description: new FormControl('@peduarte', { nonNullable: true }),
  });

  ngAfterViewInit(): void {
    if (this.zData) {
      this.form.patchValue(this.zData);
    }
  }
}

