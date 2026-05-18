import { Component, ChangeDetectionStrategy, Input, signal, computed, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
  IonContent, IonItem, IonTextarea, IonIcon,
  ModalController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  closeOutline, checkmarkOutline,
  checkmarkCircleOutline, closeCircleOutline,
} from 'ionicons/icons';

import { CreditApplication } from '../../../core/models/application.model';
import { CurrencyPanPipe } from '../../pipes/currency-pan.pipe';
import { STRINGS } from '../../../core/constants/strings';

@Component({
  selector: 'app-confirm-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CurrencyPanPipe,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
    IonContent, IonItem, IonTextarea, IonIcon,
  ],
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss'],
})
export class ConfirmModalComponent {
  private readonly modalCtrl = inject(ModalController);

  constructor() {
    addIcons({ closeOutline, checkmarkOutline, checkmarkCircleOutline, closeCircleOutline });
  }

  protected readonly STRINGS = STRINGS;

  // @Input porque Ionic pasa componentProps por asignación directa, no por binding Angular
  @Input() application!: CreditApplication;
  @Input() action!: 'APPROVE' | 'REJECT';

  comment   = signal('');
  canSubmit = computed(() => this.comment().trim().length > 0);

  get isApprove(): boolean {
    return this.action === 'APPROVE';
  }

  onCommentChange(event: CustomEvent) {
    this.comment.set((event.detail.value as string) ?? '');
  }

  dismiss() {
    this.modalCtrl.dismiss(null);
  }

  confirm() {
    if (!this.canSubmit()) return;
    this.modalCtrl.dismiss({ confirmed: true, comment: this.comment().trim() });
  }
}
