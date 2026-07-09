/**
 * strapi-sdk · sovereign wrapper for Strapi
 * CMS
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://docs.strapi.io/dev-docs/api/rest
 * Homepage: https://strapi.io
 */

export class Strapi {
  constructor({ apiKey, baseURL = 'https://strapi.io', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://docs.strapi.io/dev-docs/api/rest. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('strapi ' + res.status);
    return res.json();
  }
}

export default Strapi;

// Metadata
export const meta = {
  "name": "Strapi",
  "category": "CMS",
  "homepage": "https://strapi.io",
  "docs_url": "https://docs.strapi.io/dev-docs/api/rest",
  "endpoints_count": 0
};
