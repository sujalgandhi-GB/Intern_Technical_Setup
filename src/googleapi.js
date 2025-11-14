export class GoogleApi {
    cfg;
    http;
    constructor(cfg, http) {
        this.cfg = cfg || {};
        this.http = http || ((x) => ({ status: 500, headers: {}, bodyText: 'No HTTP' }));
    }
    appendRows(req) {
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
globalThis.GB = globalThis.GB || {};
globalThis.GB.googleapi = { GoogleApi };
//# sourceMappingURL=googleapi.js.map