import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { ApplicationService } from './application.service';
import { environment } from '../../../environments/environment';

const BASE = `${environment.apiUrl}/api/v1/applications`;

const mockPage = { content: [], totalElements: 0, totalPages: 0, number: 0, size: 10 };
const mockApp  = { id: 1, cedula: '8-123-4567', monto: 5000, plazoMeses: 24, estado: 'PENDING', creadoEn: '', actualizadoEn: '' };

describe('ApplicationService', () => {
  let service: ApplicationService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ApplicationService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(ApplicationService);
    http    = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('findAll()', () => {
    it('should GET base URL with page, size and sort params', () => {
      service.findAll().subscribe();
      const req = http.expectOne(r => r.url === BASE && r.params.has('page'));
      expect(req.request.method).toBe('GET');
      expect(req.request.params.get('sort')).toBe('createdAt,desc');
      req.flush(mockPage);
    });

    it('should include status param when a status is provided', () => {
      service.findAll('PENDING').subscribe();
      const req = http.expectOne(r => r.url === BASE && r.params.get('status') === 'PENDING');
      expect(req.request.method).toBe('GET');
      req.flush(mockPage);
    });

    it('should not include status param when status is undefined', () => {
      service.findAll(undefined).subscribe();
      const req = http.expectOne(r => r.url === BASE);
      expect(req.request.params.has('status')).toBeFalse();
      req.flush(mockPage);
    });

    it('should use provided page and size', () => {
      service.findAll(undefined, 2, 20).subscribe();
      const req = http.expectOne(r => r.url === BASE);
      expect(req.request.params.get('page')).toBe('2');
      expect(req.request.params.get('size')).toBe('20');
      req.flush(mockPage);
    });
  });

  describe('create()', () => {
    it('should POST to base URL with request body', () => {
      const payload = { cedula: '8-123-4567', monto: 5000, plazoMeses: 24 };
      service.create(payload).subscribe();
      const req = http.expectOne(BASE);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(payload);
      req.flush(mockApp);
    });
  });

  describe('findById()', () => {
    it('should GET the resource by id', () => {
      service.findById(42).subscribe();
      const req = http.expectOne(`${BASE}/42`);
      expect(req.request.method).toBe('GET');
      req.flush(mockApp);
    });
  });

  describe('changeStatus()', () => {
    it('should PATCH the status endpoint with body', () => {
      const body = { nuevoEstado: 'APPROVED', comentario: 'Todo correcto' };
      service.changeStatus(42, body).subscribe();
      const req = http.expectOne(`${BASE}/42/status`);
      expect(req.request.method).toBe('PATCH');
      expect(req.request.body).toEqual(body);
      req.flush(mockApp);
    });
  });
});
