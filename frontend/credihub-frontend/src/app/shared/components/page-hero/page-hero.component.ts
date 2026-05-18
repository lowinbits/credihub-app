import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  logInOutline, personAddOutline, documentTextOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-page-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonIcon],
  templateUrl: './page-hero.component.html',
  styleUrls:   ['./page-hero.component.scss'],
})
export class PageHeroComponent {
  readonly iconName = input.required<string>();
  readonly title    = input.required<string>();
  readonly subtitle = input.required<string>();

  constructor() {
    addIcons({ logInOutline, personAddOutline, documentTextOutline });
  }
}
