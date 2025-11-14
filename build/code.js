// Top-level global doGet for Apps Script web app (supports query parameter 'name')
function doGet(e) {
  // If compiled from TypeScript and GB global exists, use GB.hello, else fallback
  var name = (e && e.parameter && e.parameter.name) ? e.parameter.name : "world";
  if (globalThis.GB && typeof globalThis.GB.hello === 'function') {
    var text = globalThis.GB.hello(name);
    return ContentService.createTextOutput(text)
      .setMimeType(ContentService.MimeType.TEXT);
  }
  // Fallback: simple greeting only
  return ContentService.createTextOutput("Hello, " + name + "!\n")
    .setMimeType(ContentService.MimeType.TEXT);
}
