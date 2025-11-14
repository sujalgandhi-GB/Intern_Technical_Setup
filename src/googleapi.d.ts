import type { ServiceConfig, HttpFn, GoogleAppendRowRequest } from './types.js';
export declare class GoogleApi {
    private cfg;
    private http;
    constructor(cfg?: ServiceConfig, http?: HttpFn);
    appendRows(req: GoogleAppendRowRequest): boolean;
}
//# sourceMappingURL=googleapi.d.ts.map