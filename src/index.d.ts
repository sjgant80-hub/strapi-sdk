/**
 * strapi-sdk TypeScript declarations
 */
export interface StrapiOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Strapi {
  constructor(options?: StrapiOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Strapi;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
