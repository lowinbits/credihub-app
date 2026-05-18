import { TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { of, throwError } from 'rxjs';
import { ModalController, ToastController } from '@ionic/angular/standalone';

import { ApplicationsPage } from './applications.page';
import { ApplicationService } from '../../core/services/application.service';
import { CreditApplication, ApplicationStatus } from '../../core/models/application.model';
import { STRINGS } from '../../core/constants/strings';

const mockApp: CreditApplication = {
  id: 1, cedula: '8-123-4567', monto: 5000, plazoMeses: 24,
  estado: ApplicationStatus.PENDING, creadoEn: '2024-01-01', actualizadoEn: '2024-01-01',
};
const mockPage = { content: [mockApp], totalElements: 1, totalPages: 1, number: 0, size: 10 };

describe('ApplicationsPage', () => {
  let serviceSpy:   jasmine.SpyObj<ApplicationService>;
  let modalCtrlSpy: jasmine.SpyObj<ModalController>;
  let toastCtrlSpy: jasmine.SpyObj<ToastController>;

  beforeEach(async () => {
    serviceSpy = jasmine.createSpyObj('ApplicationService', ['findAll', 'changeStatus']);
    serviceSpy.findAll.and.returnValue(of(mockPage));
    serviceSpy.changeStatus.and.returnValue(of(mockApp));

    const modalInstance = {
      present:       jasmine.createSpy().and.returnValue(Promise.resolve()),
      onDidDismiss:  jasmine.createSpy().and.returnValue(Promise.resolve({ data: null })),
    };
    modalCtrlSpy = jasmine.createSpyObj('ModalController', ['create']);
    modalCtrlSpy.create.and.returnValue(Promise.resolve(modalInstance as any));

    toastCtrlSpy = jasmine.createSpyObj('ToastController', ['create']);
    toastCtrlSpy.create.and.returnValue(Promise.resolve({ present: jasmine.createSpy() } as any));

    await TestBed.configureTestingModule({
      imports: [ApplicationsPage],
      providers: [
        { provide: ApplicationService,  useValue: serviceSpy   },
        { provide: ModalController,     useValue: modalCtrlSpy },
        { provide: ToastController,     useValue: toastCtrlSpy },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should load applications on ngOnInit', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.ngOnInit();
    expect(serviceSpy.findAll).toHaveBeenCalled();
  });

  it('should populate applications signal after successful load', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.ngOnInit();
    expect(fixture.componentInstance.applications()).toEqual([mockApp]);
  });

  it('should set isLoading to false after load', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.loadApplications();
    expect(fixture.componentInstance.isLoading()).toBeFalse();
  });

  it('should call findAll with undefined when filter is ALL', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.activeFilter.set('ALL');
    fixture.componentInstance.loadApplications();
    expect(serviceSpy.findAll).toHaveBeenCalledWith(undefined);
  });

  it('should call findAll with status when filter is not ALL', () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.activeFilter.set('PENDING');
    fixture.componentInstance.loadApplications();
    expect(serviceSpy.findAll).toHaveBeenCalledWith('PENDING');
  });

  it('should set error signal when service returns an error with detail', () => {
    serviceSpy.findAll.and.returnValue(throwError(() => ({ error: { detail: 'Error de red' } })));
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.loadApplications();
    expect(fixture.componentInstance.error()).toBe('Error de red');
    expect(fixture.componentInstance.isLoading()).toBeFalse();
  });

  it('should use fallback error message when no detail is provided', () => {
    serviceSpy.findAll.and.returnValue(throwError(() => ({})));
    const fixture = TestBed.createComponent(ApplicationsPage);
    fixture.componentInstance.loadApplications();
    expect(fixture.componentInstance.error()).toBe(STRINGS.applications.errorLoad);
  });

  it('should open modal when onApprove is called', async () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    await fixture.componentInstance.onApprove(mockApp);
    expect(modalCtrlSpy.create).toHaveBeenCalled();
  });

  it('should open modal when onReject is called', async () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    await fixture.componentInstance.onReject(mockApp);
    expect(modalCtrlSpy.create).toHaveBeenCalled();
  });

  it('should create modal with APPROVE action for onApprove', async () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    await fixture.componentInstance.onApprove(mockApp);
    expect(modalCtrlSpy.create).toHaveBeenCalledWith(
      jasmine.objectContaining({ componentProps: jasmine.objectContaining({ action: 'APPROVE' }) })
    );
  });

  it('should create modal with REJECT action for onReject', async () => {
    const fixture = TestBed.createComponent(ApplicationsPage);
    await fixture.componentInstance.onReject(mockApp);
    expect(modalCtrlSpy.create).toHaveBeenCalledWith(
      jasmine.objectContaining({ componentProps: jasmine.objectContaining({ action: 'REJECT' }) })
    );
  });
});
