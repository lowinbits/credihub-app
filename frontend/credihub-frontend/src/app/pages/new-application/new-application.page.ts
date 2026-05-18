import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonInput, IonIcon,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  idCardOutline, cashOutline,
  calendarOutline, alertCircleOutline,
} from 'ionicons/icons';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { SubmitButtonComponent } from '../../shared/components/submit-button/submit-button.component';

import { ApplicationService } from '../../core/services/application.service';
import { STRINGS } from '../../core/constants/strings';

@Component({
  selector: 'app-new-application',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    PageHeroComponent, SubmitButtonComponent,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonIcon,
  ],
  templateUrl: './new-application.page.html',
  styleUrls: ['./new-application.page.scss'],
})
export class NewApplicationPage {
  private readonly fb          = inject(FormBuilder);
  private readonly service     = inject(ApplicationService);
  private readonly toastCtrl   = inject(ToastController);

  constructor() {
    addIcons({ idCardOutline, cashOutline, calendarOutline, alertCircleOutline });
  }

  protected readonly STRINGS = STRINGS;

  isSubmitting = signal(false);

  form = this.fb.group({
    cedula: ['', [
      Validators.required,
      Validators.pattern(/^\d{1,2}-\d{3,4}-\d{4}$/),
    ]],
    monto: [null as number | null, [
      Validators.required,
      Validators.min(500),
      Validators.max(50000),
    ]],
    plazoMeses: [null as number | null, [
      Validators.required,
      Validators.min(6),
      Validators.max(60),
    ]],
  });

  hasError(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  getError(field: string): string {
    const errors = this.form.get(field)?.errors;
    if (!errors) return '';
    if (errors['required'])  return STRINGS.errors.required;
    if (errors['pattern'])   return STRINGS.errors.patternCedula;
    if (errors['min'])       return STRINGS.errors.min(errors['min'].min);
    if (errors['max'])       return STRINGS.errors.max(errors['max'].max);
    return STRINGS.errors.invalidField;
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    const { cedula, monto, plazoMeses } = this.form.value;

    this.service.create({ cedula: cedula!, monto: monto!, plazoMeses: plazoMeses! }).subscribe({
      next: () => {
        this.showToast(STRINGS.newApplication.successToast, 'success');
        this.form.reset();
        this.isSubmitting.set(false);
      },
      error: (err) => {
        this.showToast(err.error?.detail ?? STRINGS.newApplication.errorToast, 'danger');
        this.isSubmitting.set(false);
      },
    });
  }

  private async showToast(message: string, color: 'success' | 'danger') {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2800,
      position: 'top',
      color,
      cssClass: 'ch-toast',
    });
    await toast.present();
  }
}
