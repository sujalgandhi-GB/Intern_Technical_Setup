import { describe, it, expect } from 'vitest';
import { createApp } from '../src/app.js';
describe('App', () => {
    it('should run app status mock', () => {
        const app = createApp('node', {
            google: { token: 'test' },
            notion: { token: 'test' },
            slack: { token: 'test' }
        });
        const result = app.run();
        expect(result).toContain('google:');
    });
});
//# sourceMappingURL=sample.test.js.map