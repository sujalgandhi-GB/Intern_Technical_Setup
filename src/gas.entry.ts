declare const global: any;

function hello(name: string): string {
  const cfgs = { google: {}, notion: {}, slack: {} };
  const app = (globalThis as any).GB.app.createApp('gas', cfgs);
  const status = app.run();
  var n = (name || "").trim() || "world";
  return `Hello, ${n}! ${status}`;
}

function doGet() {
  var text = hello("web");
  return (globalThis as any).ContentService.createTextOutput(text).setMimeType((globalThis as any).ContentService.MimeType.TEXT);
}


(globalThis as any).GB = (globalThis as any).GB || {};
(globalThis as any).GB.hello = hello;
(globalThis as any).GB.doGet = doGet;
