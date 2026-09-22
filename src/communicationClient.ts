// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { FeedbackClient, MessageClient, NegotiationClient, NotificationClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { CommunicationConfiguration } from "./configuration/communicationConfiguration.js";

const DEFAULT_CONFIG: Required<CommunicationConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  feedbackBaseUrl: "https://api.ebay.com/commerce/feedback/v1",
  messageBaseUrl: "https://api.ebay.com/commerce/message/v1",
  negotiationBaseUrl: "https://api.ebay.com/sell/negotiation/v1",
  notificationBaseUrl: "https://api.ebay.com/commerce/notification/v1",
};

const ALLOWED_HOSTS: readonly string[] = [
  "api.ebay.com",
  "api.sandbox.ebay.com",
  "apim.ebay.com",
  "apim.sandbox.ebay.com",
  "apiz.ebay.com",
  "apiz.sandbox.ebay.com",
  "graphqlapi.sandbox.ebay.com",
];

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Communication SDK. */
export class CommunicationClient {
  readonly feedback: FeedbackClient;
  readonly message: MessageClient;
  readonly negotiation: NegotiationClient;
  readonly notification: NotificationClient;

  constructor(config?: CommunicationConfiguration) {
    const merged: Required<CommunicationConfiguration> = { ...DEFAULT_CONFIG, ...config };
    const allowedHosts = [...ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.feedbackBaseUrl, allowedHosts);
    validateUrl(merged.messageBaseUrl, allowedHosts);
    validateUrl(merged.negotiationBaseUrl, allowedHosts);
    validateUrl(merged.notificationBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.feedback = new FeedbackClient(merged, auth);
    this.message = new MessageClient(merged, auth);
    this.negotiation = new NegotiationClient(merged, auth);
    this.notification = new NotificationClient(merged, auth);
  }

  /**
   * Releases held resources. fetch-based clients keep no connection pool, so this is a
   * no-op; it exists so callers can share lifecycle code with the Java and Python SDKs.
   */
  async close(): Promise<void> {
    return Promise.resolve();
  }
}
