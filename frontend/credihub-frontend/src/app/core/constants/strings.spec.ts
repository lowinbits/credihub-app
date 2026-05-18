import { STRINGS } from './strings';

describe('STRINGS', () => {

  describe('tabs', () => {
    it('should define applications label', () => expect(STRINGS.tabs.applications).toBeTruthy());
    it('should define newApplication label', () => expect(STRINGS.tabs.newApplication).toBeTruthy());
  });

  describe('applications', () => {
    it('should define all filter labels', () => {
      expect(STRINGS.applications.filterAll).toBeTruthy();
      expect(STRINGS.applications.filterPending).toBeTruthy();
      expect(STRINGS.applications.filterApproved).toBeTruthy();
      expect(STRINGS.applications.filterRejected).toBeTruthy();
    });

    it('should define action button labels', () => {
      expect(STRINGS.applications.btnApprove).toBeTruthy();
      expect(STRINGS.applications.btnReject).toBeTruthy();
    });

    it('should define empty state texts', () => {
      expect(STRINGS.applications.emptyTitle).toBeTruthy();
      expect(STRINGS.applications.emptyMessage).toBeTruthy();
    });

    it('should define error and toast messages', () => {
      expect(STRINGS.applications.errorLoad).toBeTruthy();
      expect(STRINGS.applications.toastApproved).toBeTruthy();
      expect(STRINGS.applications.toastRejected).toBeTruthy();
      expect(STRINGS.applications.errorStatus).toBeTruthy();
    });
  });

  describe('newApplication', () => {
    it('should define page and hero texts', () => {
      expect(STRINGS.newApplication.title).toBeTruthy();
      expect(STRINGS.newApplication.heroTitle).toBeTruthy();
      expect(STRINGS.newApplication.heroSubtitle).toBeTruthy();
    });

    it('should define cedula field texts', () => {
      expect(STRINGS.newApplication.cedula.label).toBeTruthy();
      expect(STRINGS.newApplication.cedula.placeholder).toBeTruthy();
      expect(STRINGS.newApplication.cedula.hint).toBeTruthy();
    });

    it('should define monto field texts', () => {
      expect(STRINGS.newApplication.monto.label).toBeTruthy();
      expect(STRINGS.newApplication.monto.hint).toBeTruthy();
    });

    it('should define plazoMeses field texts', () => {
      expect(STRINGS.newApplication.plazoMeses.label).toBeTruthy();
      expect(STRINGS.newApplication.plazoMeses.hint).toBeTruthy();
    });

    it('should define submit button and toast texts', () => {
      expect(STRINGS.newApplication.btnSubmit).toBeTruthy();
      expect(STRINGS.newApplication.btnSubmitting).toBeTruthy();
      expect(STRINGS.newApplication.successToast).toBeTruthy();
      expect(STRINGS.newApplication.errorToast).toBeTruthy();
    });
  });

  describe('confirmModal', () => {
    it('should define approve and reject titles', () => {
      expect(STRINGS.confirmModal.titleApprove).toBeTruthy();
      expect(STRINGS.confirmModal.titleReject).toBeTruthy();
    });

    it('should define summary labels', () => {
      expect(STRINGS.confirmModal.summaryLabelCedula).toBeTruthy();
      expect(STRINGS.confirmModal.summaryLabelMonto).toBeTruthy();
      expect(STRINGS.confirmModal.summaryLabelPlazo).toBeTruthy();
    });

    it('should define comment field texts', () => {
      expect(STRINGS.confirmModal.commentLabel).toBeTruthy();
      expect(STRINGS.confirmModal.commentPlaceholder).toBeTruthy();
      expect(STRINGS.confirmModal.commentHint).toBeTruthy();
    });
  });

  describe('errors', () => {
    it('should define static error messages', () => {
      expect(STRINGS.errors.required).toBeTruthy();
      expect(STRINGS.errors.patternCedula).toBeTruthy();
      expect(STRINGS.errors.invalidField).toBeTruthy();
    });

    it('errors.min() should include the minimum value', () => {
      expect(STRINGS.errors.min(500)).toContain('500');
    });

    it('errors.max() should include the maximum value', () => {
      expect(STRINGS.errors.max(50000)).toContain('50000');
    });
  });

});
