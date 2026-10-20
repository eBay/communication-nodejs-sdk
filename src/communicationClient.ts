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

import { DEFAULT_ALLOWED_HOSTS } from "./configuration/allowedHosts.js";
import { FeedbackClient, MessageClient, NotificationClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { CommunicationConfiguration } from "./configuration/communicationConfiguration.js";

const DEFAULT_CONFIG: Required<CommunicationConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  feedbackBaseUrl: "https://api.ebay.com/commerce/feedback/v1",
  messageBaseUrl: "https://api.ebay.com/commerce/message/v1",
  notificationBaseUrl: "https://api.ebay.com/commerce/notification/v1",
};

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (parsed.protocol !== "https:") {
    throw new Error(`URL must use https: ${url}`);
  }
  const host = parsed.hostname;
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Communication SDK. */
export class CommunicationClient {
  readonly feedback: FeedbackClient;
  readonly message: MessageClient;
  readonly notification: NotificationClient;

  constructor(config?: CommunicationConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<CommunicationConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    const allowedHosts = [...DEFAULT_ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.feedbackBaseUrl, allowedHosts);
    validateUrl(merged.messageBaseUrl, allowedHosts);
    validateUrl(merged.notificationBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.feedback = new FeedbackClient(merged, auth);
    this.message = new MessageClient(merged, auth);
    this.notification = new NotificationClient(merged, auth);
  }
}
