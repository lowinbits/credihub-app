import { TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ModalController } from '@ionic/angular/standalone';

import { ConfirmModalComponent } from './confirm-modal.component';
import { CreditApplication, ApplicationStatus } from '../../../core/models/application.model';

const mockApp: CreditApplication = {
  id: 1, cedula: '8-123-4567', monto: 5000, plazoMeses: 24,
  estado: ApplicationStatus.PENDING, creadoEn: '2024-01-01', actualizadoEn: '2024-01-01',
};

describe('ConfirmModalComponent', () => {
  let modalCtrlSpy: jasmine.SpyObj<ModalController>;

  beforeEach(async () => {
    modalCtrlSpy = jasmine.createSpyObj('ModalController', ['dismiss']);
    modalCtrlSpy.dismiss.and.returnValue(Promise.resolve(true));

    await TestBed.configureTestingModule({
      imports: [ConfirmModalComponent],
      providers: [
        { provide: ModalController, useValue: modalCtrlSpy },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  function create(action: 'APPROVE' | 'REJECT') {
    const fixture = TestBed.createComponent(ConfirmModalComponent);
    fixture.componentInstance.application = mockApp;
    fixture.componentInstance.action      = action;
    fixture.detectChanges();
    return fixture;
  }

  it('should create', () => {
    expect(create('APPROVE').componentInstance).toBeTruthy();
  });

  describe('isApprove getter', () => {
    it('should return true for APPROVE action', () => {
      expect(create('APPROVE').componentInstance.isApprove).toBeTrue();
    });

    it('should return false for REJECT action', () => {
      expect(create('REJECT').componentInstance.isApprove).toBeFalse();
    });
  });

  describe('canSubmit signal', () => {
    it('should be false when comment is empty', () => {
      const fixture = create('APPROVE');
      expect(fixture.componentInstance.canSubmit()).toBeFalse();
    });

    it('should be true when comment has content', () => {
      const fixture = create('APPROVE');
      fixture.componentInstance.comment.set('Aprobado por buen historial');
      expect(fixture.componentInstance.canSubmit()).toBeTrue();
    });

    it('should be false when comment contains only whitespace', () => {
      const fixture = create('APPROVE');
      fixture.componentInstance.comment.set('   ');
      expect(fixture.componentInstance.canSubmit()).toBeFalse();
    });
  });

  describe('confirm()', () => {
    it('should not dismiss when comment is empty', () => {
      const fixture = create('APPROVE');
      fixture.componentInstance.confirm();
      expect(modalCtrlSpy.dismiss).not.toHaveBeenCalled();
    });

    it('should dismiss with confirmed=true and trimmed comment', () => {
      const fixture = create('APPROVE');
      fixture.componentInstance.comment.set('  Buen historial  ');
      fixture.componentInstance.confirm();
      expect(modalCtrlSpy.dismiss).toHaveBeenCalledWith({
        confirmed: true,
        comment:   'Buen historial',
      });
    });
  });

  describe('dismiss()', () => {
    it('should dismiss the modal with null', () => {
      const fixture = create('APPROVE');
      fixture.componentInstance.dismiss();
      expect(modalCtrlSpy.dismiss).toHaveBeenCalledWith(null);
    });
  });

  describe('onCommentChange()', () => {
    it('should update the comment signal', () => {
      const fixture = create('APPROVE');
      const event = { detail: { value: 'Nuevo comentario' } } as CustomEvent;
      fixture.componentInstance.onCommentChange(event);
      expect(fixture.componentInstance.comment()).toBe('Nuevo comentario');
    });

    it('should set empty string when value is null', () => {
      const fixture = create('APPROVE');
      const event = { detail: { value: null } } as any;
      fixture.componentInstance.onCommentChange(event);
      expect(fixture.componentInstance.comment()).toBe('');
    });
  });
});
