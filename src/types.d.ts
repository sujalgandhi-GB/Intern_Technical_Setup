export interface ServiceConfig {
  baseUrl?: string;
  token?: string;
  projectId?: string; // e.g. for Sheets/Drive
}

export interface HttpRequest {
  method: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  payload?: string; // serialized
}

export interface HttpResponse {
  status: number;
  headers: Record<string, string>;
  bodyText: string;
}

export interface GoogleAppendRowRequest {
  spreadsheetId: string;
  rangeA1: string; // e.g. "Sheet1!A1"
  values: (string | number | boolean | null)[];
}

export interface NotionQueryRequest {
  databaseId: string;
  filterJson?: string; // stringified Notion filter
}

export interface SlackMessage {
  channel: string;
  text: string;
}

export type HttpFn = (req: HttpRequest) => HttpResponse;

// Global registry for Node and GAS, used for module initialization
export interface GBGlobal {
  http?: { create: (cfg?: ServiceConfig) => HttpFn };
  googleapi?: { GoogleApi: new (cfg?: ServiceConfig, http?: HttpFn) => any };
  notionapi?: { NotionApi: new (cfg?: ServiceConfig, http?: HttpFn) => any };
  slackapi?: { SlackApi: new (cfg?: ServiceConfig, http?: HttpFn) => any };
  app?: { createApp: (env: 'node' | 'gas', cfgs: Record<string, ServiceConfig>) => any };
  [key: string]: any;
}
// Declare for global usage
declare var GB: GBGlobal;
