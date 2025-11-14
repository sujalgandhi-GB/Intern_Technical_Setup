export class SlackApi {
    cfg;
    http;
    constructor(cfg, http) {
        this.cfg = cfg || {};
        this.http = http || ((x) => ({ status: 500, headers: {}, bodyText: 'No HTTP' }));
    }
    postMessage(msg) {
        const url = this.cfg.baseUrl || 'https://example.slackapi.test/chat.postMessage';
        const payload = JSON.stringify({
            channel: msg.channel,
            text: msg.text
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
globalThis.GB.slackapi = { SlackApi };
//# sourceMappingURL=slackapi.js.map