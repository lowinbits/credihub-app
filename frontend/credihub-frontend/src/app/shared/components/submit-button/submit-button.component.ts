import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { IonButton, IonSpinner, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  logInOutline, personAddOutline, paperPlaneOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-submit-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonButton, IonSpinner, IonIcon],
  templateUrl: './submit-button.component.html',
  styleUrls:   ['./submit-button.component.scss'],
})
export class SubmitButtonComponent {
  readonly isSubmitting  = input.required<boolean>();
  readonly label         = input.required<string>();
  readonly loadingLabel  = input.required<string>();
  readonly iconName      = input.required<string>();

  constructor() {
    addIcons({ logInOutline, personAddOutline, paperPlaneOutline });
  }
}
