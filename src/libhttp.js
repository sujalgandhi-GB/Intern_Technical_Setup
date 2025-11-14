// Initialize HTTP handler
export function create(cfg) {
    // Google Apps Script environment
    if (typeof globalThis !== "undefined" && globalThis.UrlFetchApp != null) {
        return (req) => {
            const res = globalThis.UrlFetchApp.fetch(req.url, {
                method: req.method,
                contentType: req.headers?.['Content-Type'] || 'application/json',
                headers: req.headers,
                muteHttpExceptions: true,
                payload: req.payload
            });
            return {
                status: res.getResponseCode(),
                headers: res.getAllHeaders(),
                bodyText: res.getContentText()
            };
        };
    }
    // Node/local: Mock for CI/test, replace with real logic for live
    return (req) => {
        // For test: echo mock response
        const echo = JSON.stringify({ url: req.url, method: req.method, ok: true });
        return {
            status: 200,
            headers: {},
            bodyText: echo
        };
    };
}
globalThis.GB = globalThis.GB || {};
globalThis.GB.http = { create };
//# sourceMappingURL=libhttp.js.map