"use strict";

// src/node.entry.ts
function main() {
  const cfgs = {
    google: { token: process.env.GOOGLETOKEN },
    notion: { token: process.env.NOTIONTOKEN },
    slack: { token: process.env.SLACKTOKEN }
  };
  const app = globalThis.GB.app.createApp("node", cfgs);
  const result = app.run();
  console.log(result);
}
main();
