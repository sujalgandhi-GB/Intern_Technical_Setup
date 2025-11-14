export class NotionApi {
    cfg;
    http;
    constructor(cfg, http) {
        this.cfg = cfg || {};
        this.http = http || ((x) => ({ status: 500, headers: {}, bodyText: 'No HTTP' }));
    }
    queryDatabase(req) {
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
        }
        catch {
            return { ok: false };
        }
    }
}
globalThis.GB = globalThis.GB || {};
globalThis.GB.notionapi = { NotionApi };
//# sourceMappingURL=notionapi.js.map