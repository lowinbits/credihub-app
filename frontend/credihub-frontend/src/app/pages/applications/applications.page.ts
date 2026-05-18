import { Component, ChangeDetectionStrategy, OnInit, signal, inject } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSegment, IonSegmentButton, IonLabel,
  IonCard, IonCardHeader, IonCardContent,
  IonButton, IonButtons, IonIcon, IonText, IonSkeletonText,
  IonRefresher, IonRefresherContent,
  ModalController, ToastController,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { checkmarkOutline, closeOutline, documentTextOutline, logOutOutline } from 'ionicons/icons';

import { ApplicationService } from '../../core/services/application.service';
import { AuthService } from '../../core/services/auth.service';
import { STRINGS } from '../../core/constants/strings';
import { CreditApplication, ApplicationStatus } from '../../core/models/application.model';
import { ApplicationCardComponent } from '../../shared/components/application-card/application-card.component';
import { ConfirmModalComponent } from '../../shared/components/confirm-modal/confirm-modal.component';

@Component({
  selector: 'app-applications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ApplicationCardComponent,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonSegment, IonSegmentButton, IonLabel,
    IonCard, IonCardHeader, IonCardContent,
    IonButton, IonButtons, IonIcon, IonText, IonSkeletonText,
    IonRefresher, IonRefresherContent,
  ],
  templateUrl: './applications.page.html',
  styleUrls: ['./applications.page.scss'],
})
export class ApplicationsPage implements OnInit {
  private readonly service     = inject(ApplicationService);
  private readonly authService = inject(AuthService);
  private readonly modalCtrl   = inject(ModalController);
  private readonly toastCtrl   = inject(ToastController);

  applications  = signal<CreditApplication[]>([]);
  isLoading     = signal(false);
  error         = signal<string | null>(null);
  activeFilter  = signal<string>('ALL');

  protected readonly ApplicationStatus = ApplicationStatus;
  protected readonly STRINGS = STRINGS;

  constructor() {
    addIcons({ checkmarkOutline, closeOutline, documentTextOutline, logOutOutline });
  }

  logout() {
    this.authService.logout();
  }

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.isLoading.set(true);
    this.error.set(null);

    const filter = this.activeFilter() === 'ALL' ? undefined : this.activeFilter();

    this.service.findAll(filter).subscribe({
      next: (page) => {
        this.applications.set(page.content);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.error?.detail ?? STRINGS.applications.errorLoad);
        this.isLoading.set(false);
      },
    });
  }

  onFilterChange(event: CustomEvent) {
    this.activeFilter.set(event.detail.value);
    this.loadApplications();
  }

  handleRefresh(event: CustomEvent) {
    (event.target as HTMLIonRefresherElement).complete();
    this.loadApplications();
  }

  async onApprove(app: CreditApplication) {
    await this.presentConfirmModal(app, 'APPROVE');
  }

  async onReject(app: CreditApplication) {
    await this.presentConfirmModal(app, 'REJECT');
  }

  private async presentConfirmModal(app: CreditApplication, action: 'APPROVE' | 'REJECT') {
    const modal = await this.modalCtrl.create({
      component: ConfirmModalComponent,
      componentProps: { application: app, action },
      initialBreakpoint: 0.75,
      breakpoints: [0, 0.75],
      handle: true,
    });
    await modal.present();

    const { data } = await modal.onDidDismiss();
    if (data?.confirmed) {
      const nuevoEstado = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
      this.changeStatus(app.id, nuevoEstado, data.comment);
    }
  }

  private changeStatus(id: number, nuevoEstado: string, comentario: string) {
    this.service.changeStatus(id, { nuevoEstado, comentario }).subscribe({
      next: () => {
        const msg   = nuevoEstado === 'APPROVED' ? STRINGS.applications.toastApproved : STRINGS.applications.toastRejected;
        const color = nuevoEstado === 'APPROVED' ? 'success' : 'danger';
        this.showToast(msg, color);
        this.loadApplications();
      },
      error: (err) => {
        this.showToast(err.error?.detail ?? STRINGS.applications.errorStatus, 'danger');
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
