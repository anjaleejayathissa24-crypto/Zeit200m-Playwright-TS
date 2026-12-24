import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiHelper {
  constructor(readonly request: APIRequestContext) {}

  get(url: string, options?: Parameters<APIRequestContext['get']>[1]): Promise<APIResponse> {
    return this.request.get(url, options);
  }

  post(url: string, options?: Parameters<APIRequestContext['post']>[1]): Promise<APIResponse> {
    return this.request.post(url, options);
  }

  put(url: string, options?: Parameters<APIRequestContext['put']>[1]): Promise<APIResponse> {
    return this.request.put(url, options);
  }

  patch(url: string, options?: Parameters<APIRequestContext['patch']>[1]): Promise<APIResponse> {
    return this.request.patch(url, options);
  }

  delete(url: string, options?: Parameters<APIRequestContext['delete']>[1]): Promise<APIResponse> {
    return this.request.delete(url, options);
  }

  async expectStatus(response: APIResponse, expectedStatus: number): Promise<void> {
    if (response.status() !== expectedStatus) {
      throw new Error(
        `Expected API status ${expectedStatus}, received ${response.status()} for ${response.url()}`,
      );
    }
  }
}
