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
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule, RouterLink,
    PageHeroComponent, SubmitButtonComponent,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonInput, IonButton, IonIcon,
  ],
  templateUrl: './login.page.html',
  styleUrls:   ['./login.page.scss'],
})
export class LoginPage {
  private readonly authService = inject(AuthService);
  private readonly toastCtrl   = inject(ToastController);
  private readonly router      = inject(Router);
  private readonly fb          = inject(FormBuilder);

  protected readonly STRINGS = STRINGS;

  isSubmitting = signal(false);
  showPassword = signal(false);

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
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
    this.authService.login({ username: username!, password: password! }).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.router.navigate(['/applications']);
      },
      error: (err) => {
        this.showToast(err.status === 401
          ? STRINGS.auth.errorCredentials
          : (err.error?.detail ?? STRINGS.auth.errorLogin));
        this.isSubmitting.set(false);
      },
    });
  }

  private async showToast(message: string) {
    const toast = await this.toastCtrl.create({
      message, duration: 2800, position: 'top', color: 'danger', cssClass: 'ch-toast',
    });
    await toast.present();
  }
}
