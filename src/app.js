import { create as createHttp } from './libhttp.js';
import { GoogleApi } from './googleapi.js';
import { NotionApi } from './notionapi.js';
import { SlackApi } from './slackapi.js';
function createApp(env, cfgs) {
    const http = createHttp(cfgs.google);
    const g = new GoogleApi(cfgs.google, http);
    const n = new NotionApi(cfgs.notion, http);
    const s = new SlackApi(cfgs.slack, http);
    function run() {
        const appended = g.appendRows({
            spreadsheetId: "demo",
            rangeA1: "Sheet1!A1",
            values: ["hello", "world", env]
        });
        const notion = n.queryDatabase({ databaseId: "dbdemo" });
        const posted = s.postMessage({ channel: "general", text: "Build complete." });
        return `google:${appended} notion:${notion.total ?? 0} slack:${posted}`;
    }
    return { run };
}
globalThis.GB = globalThis.GB || {};
globalThis.GB.app = { createApp };
export { createApp };
//# sourceMappingURL=app.js.map