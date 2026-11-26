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

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { CommunicationConfiguration } from "../../configuration/communicationConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/feedback/client/index.js";
import {
  getItemsAwaitingFeedback,
  getFeedback,
  leaveFeedback,
  getFeedbackRatingSummary,
  respondToFeedback,
  type GetItemsAwaitingFeedbackData,
  type GetFeedbackData,
  type LeaveFeedbackData,
  type GetFeedbackRatingSummaryData,
  type RespondToFeedbackData,
} from "../../generated/feedback/index.js";

/** Typed feedback REST wrapper. One method per operationId over the generated hey-api client. */
export class FeedbackClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: CommunicationConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.feedbackBaseUrl ?? "https://api.ebay.com/commerce/feedback/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getItemsAwaitingFeedback(
    query?: GetItemsAwaitingFeedbackData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getItemsAwaitingFeedback({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getFeedback(
    query: GetFeedbackData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getFeedback({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async leaveFeedback(
    body: LeaveFeedbackData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      leaveFeedback({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getFeedbackRatingSummary(
    query: GetFeedbackRatingSummaryData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getFeedbackRatingSummary({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async respondToFeedback(
    body: RespondToFeedbackData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      respondToFeedback({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
