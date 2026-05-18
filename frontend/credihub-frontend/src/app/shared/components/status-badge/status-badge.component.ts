import { Component, ChangeDetectionStrategy, input, computed } from '@angular/core';
import { ApplicationStatus, STATUS_LABEL } from '../../../core/models/application.model';

@Component({
  selector: 'app-status-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './status-badge.component.html',
  styleUrls: ['./status-badge.component.scss'],
})
export class StatusBadgeComponent {
  status = input<ApplicationStatus>(ApplicationStatus.PENDING);

  label = computed(() => STATUS_LABEL[this.status()]);

  protected readonly ApplicationStatus = ApplicationStatus;
}
