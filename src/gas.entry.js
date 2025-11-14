function hello(name) {
    const cfgs = { google: {}, notion: {}, slack: {} };
    const app = globalThis.GB.app.createApp('gas', cfgs);
    const status = app.run();
    var n = (name || "").trim() || "world";
    return `Hello, ${n}! ${status}`;
}
function doGet() {
    var text = hello("web");
    return globalThis.ContentService.createTextOutput(text).setMimeType(globalThis.ContentService.MimeType.TEXT);
}
globalThis.GB = globalThis.GB || {};
globalThis.GB.hello = hello;
globalThis.GB.doGet = doGet;
export {};
//# sourceMappingURL=gas.entry.js.map