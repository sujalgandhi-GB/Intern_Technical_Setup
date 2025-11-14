// NodeJS entrypoint
function main() {
  const cfgs = {
    google: { token: process.env.GOOGLETOKEN },
    notion: { token: process.env.NOTIONTOKEN },
    slack: { token: process.env.SLACKTOKEN }
  };
  const app = (globalThis as any).GB.app.createApp('node', cfgs);
  const result = app.run();
  console.log(result);
}
// No exports needed for bundling
main();
