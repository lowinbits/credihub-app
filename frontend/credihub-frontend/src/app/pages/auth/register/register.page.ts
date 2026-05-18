import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonItem, IonInput, IonButton, IonIcon,
  ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

import { AuthService } from '../../../core/services/auth.service';
import { STRINGS } from '../../../core/constants/strings';
import { PageHeroComponent } from '../../../shared/components/page-hero/page-hero.component';
import { SubmitButtonComponent } from '../../../shared/components/submit-button/submit-button.component';

@Component({
  selector: 'app-register',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule, RouterLink,
    PageHeroComponent, SubmitButtonComponent,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonButton, IonIcon,
  ],
  templateUrl: './register.page.html',
  styleUrls:   ['./register.page.scss'],
})
export class RegisterPage {
  private readonly authService = inject(AuthService);
  private readonly toastCtrl   = inject(ToastController);
  private readonly router      = inject(Router);
  private readonly fb          = inject(FormBuilder);

  protected readonly STRINGS = STRINGS;

  isSubmitting = signal(false);
  showPassword = signal(false);

  form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor() {
    addIcons({ eyeOutline, eyeOffOutline });
  }

  togglePassword() { this.showPassword.update(v => !v); }

  hasError(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl?.touched);
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isSubmitting.set(true);
    const { username, password } = this.form.value;
    this.authService.register({ username: username!, password: password! }).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.showToast(STRINGS.auth.successRegister, 'success');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.showToast(err.error?.detail ?? STRINGS.auth.errorRegister, 'danger');
        this.isSubmitting.set(false);
      },
    });
  }

  private async showToast(message: string, color: string = 'danger') {
    const toast = await this.toastCtrl.create({
      message, duration: 2800, position: 'top', color, cssClass: 'ch-toast',
    });
    await toast.present();
  }
}
