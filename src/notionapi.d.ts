import type { ServiceConfig, HttpFn, NotionQueryRequest } from './types.js';
export declare class NotionApi {
    private cfg;
    private http;
    constructor(cfg?: ServiceConfig, http?: HttpFn);
    queryDatabase(req: NotionQueryRequest): {
        ok: boolean;
        total?: number;
    };
}
//# sourceMappingURL=notionapi.d.ts.map