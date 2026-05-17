import { TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { of, throwError } from 'rxjs';
import { ToastController } from '@ionic/angular/standalone';

import { NewApplicationPage } from './new-application.page';
import { ApplicationService } from '../../core/services/application.service';
import { STRINGS } from '../../core/constants/strings';

const mockCreated: any = {
  id: 1, cedula: '8-123-4567', monto: 5000, plazoMeses: 24,
  estado: 'PENDING', creadoEn: '', actualizadoEn: '',
};

describe('NewApplicationPage', () => {
  let serviceSpy:   jasmine.SpyObj<ApplicationService>;
  let toastCtrlSpy: jasmine.SpyObj<ToastController>;

  beforeEach(async () => {
    serviceSpy = jasmine.createSpyObj('ApplicationService', ['create']);
    serviceSpy.create.and.returnValue(of(mockCreated));

    toastCtrlSpy = jasmine.createSpyObj('ToastController', ['create']);
    toastCtrlSpy.create.and.returnValue(Promise.resolve({ present: jasmine.createSpy() } as any));

    await TestBed.configureTestingModule({
      imports: [NewApplicationPage],
      providers: [
        { provide: ApplicationService, useValue: serviceSpy   },
        { provide: ToastController,    useValue: toastCtrlSpy },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(NewApplicationPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should expose STRINGS constant', () => {
    const fixture = TestBed.createComponent(NewApplicationPage);
    expect(fixture.componentInstance['STRINGS']).toBeDefined();
  });

  it('should start with invalid form', () => {
    const fixture = TestBed.createComponent(NewApplicationPage);
    expect(fixture.componentInstance.form.invalid).toBeTrue();
  });

  it('isSubmitting should start as false', () => {
    const fixture = TestBed.createComponent(NewApplicationPage);
    expect(fixture.componentInstance.isSubmitting()).toBeFalse();
  });

  describe('cedula validation', () => {
    it('should be invalid when empty', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const ctrl = fixture.componentInstance.form.get('cedula')!;
      ctrl.setValue('');
      expect(ctrl.hasError('required')).toBeTrue();
    });

    it('should be invalid for wrong format', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const ctrl = fixture.componentInstance.form.get('cedula')!;
      ctrl.setValue('12345678');
      expect(ctrl.hasError('pattern')).toBeTrue();
    });

    it('should be valid for format X-XXX-XXXX', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('cedula')!.setValue('8-123-4567');
      expect(fixture.componentInstance.form.get('cedula')!.valid).toBeTrue();
    });

    it('should be valid for format XX-XXXX-XXXX', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('cedula')!.setValue('12-1234-5678');
      expect(fixture.componentInstance.form.get('cedula')!.valid).toBeTrue();
    });
  });

  describe('monto validation', () => {
    it('should be invalid below 500', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('monto')!.setValue(100);
      expect(fixture.componentInstance.form.get('monto')!.hasError('min')).toBeTrue();
    });

    it('should be invalid above 50000', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('monto')!.setValue(60000);
      expect(fixture.componentInstance.form.get('monto')!.hasError('max')).toBeTrue();
    });

    it('should be valid within range', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('monto')!.setValue(15000);
      expect(fixture.componentInstance.form.get('monto')!.valid).toBeTrue();
    });
  });

  describe('plazoMeses validation', () => {
    it('should be invalid below 6 months', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('plazoMeses')!.setValue(3);
      expect(fixture.componentInstance.form.get('plazoMeses')!.hasError('min')).toBeTrue();
    });

    it('should be invalid above 60 months', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('plazoMeses')!.setValue(72);
      expect(fixture.componentInstance.form.get('plazoMeses')!.hasError('max')).toBeTrue();
    });

    it('should be valid within range', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.form.get('plazoMeses')!.setValue(24);
      expect(fixture.componentInstance.form.get('plazoMeses')!.valid).toBeTrue();
    });
  });

  describe('onSubmit()', () => {
    it('should mark all fields as touched when form is invalid', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.onSubmit();
      expect(comp.form.get('cedula')!.touched).toBeTrue();
      expect(comp.form.get('monto')!.touched).toBeTrue();
      expect(comp.form.get('plazoMeses')!.touched).toBeTrue();
    });

    it('should not call service when form is invalid', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      fixture.componentInstance.onSubmit();
      expect(serviceSpy.create).not.toHaveBeenCalled();
    });

    it('should call service.create with form values when form is valid', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.setValue({ cedula: '8-123-4567', monto: 5000, plazoMeses: 24 });
      comp.onSubmit();
      expect(serviceSpy.create).toHaveBeenCalledWith({
        cedula: '8-123-4567', monto: 5000, plazoMeses: 24,
      });
    });

    it('should reset form after successful submit', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.setValue({ cedula: '8-123-4567', monto: 5000, plazoMeses: 24 });
      comp.onSubmit();
      expect(comp.form.get('cedula')!.value).toBeNull();
    });

    it('should set isSubmitting to false after error', () => {
      serviceSpy.create.and.returnValue(throwError(() => ({ error: { detail: 'Error' } })));
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.setValue({ cedula: '8-123-4567', monto: 5000, plazoMeses: 24 });
      comp.onSubmit();
      expect(comp.isSubmitting()).toBeFalse();
    });
  });

  describe('getError()', () => {
    it('should return required message', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.get('cedula')!.setValue('');
      comp.form.get('cedula')!.markAsTouched();
      expect(comp.getError('cedula')).toBe(STRINGS.errors.required);
    });

    it('should return pattern message for invalid cedula format', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.get('cedula')!.setValue('badformat');
      expect(comp.getError('cedula')).toBe(STRINGS.errors.patternCedula);
    });

    it('should return min error message with the limit value', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.get('monto')!.setValue(100);
      expect(comp.getError('monto')).toContain('500');
    });

    it('should return max error message with the limit value', () => {
      const fixture = TestBed.createComponent(NewApplicationPage);
      const comp = fixture.componentInstance;
      comp.form.get('monto')!.setValue(60000);
      expect(comp.getError('monto')).toContain('50000');
    });
  });
});
