import type { ServiceConfig, HttpFn, NotionQueryRequest } from './types.js';

export class NotionApi {
  private cfg: ServiceConfig;
  private http: HttpFn;
  constructor(cfg?: ServiceConfig, http?: HttpFn) {
    this.cfg = cfg || {};
    this.http = http || ((x) => ({ status: 500, headers: {}, bodyText: 'No HTTP' }));
  }
  queryDatabase(req: NotionQueryRequest): { ok: boolean, total?: number } {
    const url = this.cfg.baseUrl || 'https://example.notionapi.test/databases/query';
    const payload = JSON.stringify({
      databaseId: req.databaseId,
      filter: req.filterJson || null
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
    try {
      const data = JSON.parse(res.bodyText);
      return { ok: res.status >= 200 && res.status < 300, total: data.total ?? 0 };
    } catch {
      return { ok: false };
    }
  }
}

(globalThis as any).GB = (globalThis as any).GB || {};
(globalThis as any).GB.notionapi = { NotionApi };
