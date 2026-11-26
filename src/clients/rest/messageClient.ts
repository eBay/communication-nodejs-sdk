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
} from "../../generated/message/client/index.js";
import {
  bulkUpdateConversation,
  getConversation,
  getConversations,
  sendMessage,
  updateConversation,
  type BulkUpdateConversationData,
  type GetConversationData,
  type GetConversationsData,
  type SendMessageData,
  type UpdateConversationData,
} from "../../generated/message/index.js";

/** Typed message REST wrapper. One method per operationId over the generated hey-api client. */
export class MessageClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: CommunicationConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.messageBaseUrl ?? "https://api.ebay.com/commerce/message/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async bulkUpdateConversation(
    body: BulkUpdateConversationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      bulkUpdateConversation({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getConversation(
    conversationId: NonNullable<GetConversationData["path"]>["conversation_id"],
    query: GetConversationData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getConversation({
        client: this.client,
        throwOnError: true,
        path: { conversation_id: conversationId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getConversations(
    query: GetConversationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getConversations({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async sendMessage(
    body: SendMessageData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      sendMessage({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async updateConversation(
    body: UpdateConversationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateConversation({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }
}
