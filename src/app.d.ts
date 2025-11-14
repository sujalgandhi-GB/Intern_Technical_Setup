import type { ServiceConfig } from './types.js';
declare function createApp(env: 'node' | 'gas', cfgs: Record<string, ServiceConfig>): {
    run: () => string;
};
export { createApp };
//# sourceMappingURL=app.d.ts.map