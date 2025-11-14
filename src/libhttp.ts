import type { HttpFn, HttpRequest, HttpResponse } from './types.js';

// Initialize HTTP handler
export function create(cfg?: any): HttpFn {
  // Google Apps Script environment
  if (typeof globalThis !== "undefined" && (globalThis as any).UrlFetchApp != null) {
    return (req: HttpRequest): HttpResponse => {
      const res = (globalThis as any).UrlFetchApp.fetch(req.url, {
        method: req.method,
        contentType: req.headers?.['Content-Type'] || 'application/json',
        headers: req.headers,
        muteHttpExceptions: true,
        payload: req.payload
      });
      return {
        status: res.getResponseCode(),
        headers: res.getAllHeaders() as Record<string, string>,
        bodyText: res.getContentText()
      };
    }
  }
  // Node/local: Mock for CI/test, replace with real logic for live
  return (req: HttpRequest): HttpResponse => {
    // For test: echo mock response
    const echo = JSON.stringify({ url: req.url, method: req.method, ok: true });
    return {
      status: 200,
      headers: {},
      bodyText: echo
    }
  }
}

(globalThis as any).GB = (globalThis as any).GB || {};
(globalThis as any).GB.http = { create };
