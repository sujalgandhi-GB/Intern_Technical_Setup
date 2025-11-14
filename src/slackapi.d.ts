import type { ServiceConfig, HttpFn, SlackMessage } from './types.js';
export declare class SlackApi {
    private cfg;
    private http;
    constructor(cfg?: ServiceConfig, http?: HttpFn);
    postMessage(msg: SlackMessage): boolean;
}
//# sourceMappingURL=slackapi.d.ts.map