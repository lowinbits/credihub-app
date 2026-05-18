import { TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { StatusBadgeComponent } from './status-badge.component';
import { ApplicationStatus } from '../../../core/models/application.model';

describe('StatusBadgeComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusBadgeComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should default to PENDING status', () => {
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.status()).toBe(ApplicationStatus.PENDING);
  });

  it('should compute label "Pendiente" for PENDING', () => {
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    fixture.componentRef.setInput('status', ApplicationStatus.PENDING);
    fixture.detectChanges();
    expect(fixture.componentInstance.label()).toBe('Pendiente');
  });

  it('should compute label "Aprobada" for APPROVED', () => {
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    fixture.componentRef.setInput('status', ApplicationStatus.APPROVED);
    fixture.detectChanges();
    expect(fixture.componentInstance.label()).toBe('Aprobada');
  });

  it('should compute label "Rechazada" for REJECTED', () => {
    const fixture = TestBed.createComponent(StatusBadgeComponent);
    fixture.componentRef.setInput('status', ApplicationStatus.REJECTED);
    fixture.detectChanges();
    expect(fixture.componentInstance.label()).toBe('Rechazada');
  });
});
