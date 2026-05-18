import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import {
  IonCard, IonCardHeader, IonCardSubtitle, IonCardContent,
  IonButton, IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkOutline, closeOutline } from 'ionicons/icons';

import { CreditApplication, ApplicationStatus } from '../../../core/models/application.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';
import { CurrencyPanPipe } from '../../pipes/currency-pan.pipe';
import { STRINGS } from '../../../core/constants/strings';

@Component({
  selector: 'app-application-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DatePipe, CurrencyPanPipe, StatusBadgeComponent,
    IonCard, IonCardHeader, IonCardSubtitle, IonCardContent,
    IonButton, IonIcon,
  ],
  templateUrl: './application-card.component.html',
  styleUrls:   ['./application-card.component.scss'],
})
export class ApplicationCardComponent {
  readonly app     = input.required<CreditApplication>();
  readonly approve = output<CreditApplication>();
  readonly reject  = output<CreditApplication>();

  protected readonly ApplicationStatus = ApplicationStatus;
  protected readonly STRINGS = STRINGS;

  constructor() {
    addIcons({ checkmarkOutline, closeOutline });
  }
}
