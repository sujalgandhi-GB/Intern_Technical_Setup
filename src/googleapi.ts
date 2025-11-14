import type { ServiceConfig, HttpFn, GoogleAppendRowRequest, HttpRequest, HttpResponse } from './types.js';

export class GoogleApi {
  private cfg: ServiceConfig;
  private http: HttpFn;
  constructor(cfg?: ServiceConfig, http?: HttpFn) {
    this.cfg = cfg || {};
    this.http = http || ((x) => ({ status: 500, headers: {}, bodyText: 'No HTTP' }));
  }
  appendRows(req: GoogleAppendRowRequest): boolean {
    const url = this.cfg.baseUrl || 'https://example.googleapis.test/sheets/append';
    const payload = JSON.stringify({
      spreadsheetId: req.spreadsheetId,
      range: req.rangeA1,
      values: req.values
    });
    const res = this.http({
      method: 'POST',
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': this.cfg.token ? `Bearer ${this.cfg.token}` : ''
      },
      payload
    });
    return res.status >= 200 && res.status < 300;
  }
}

(globalThis as any).GB = (globalThis as any).GB || {};
(globalThis as any).GB.googleapi = { GoogleApi };
