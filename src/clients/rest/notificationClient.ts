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
} from "../../generated/notification/client/index.js";
import {
  getConfig,
  updateConfig,
  getDestinations,
  createDestination,
  getDestination,
  updateDestination,
  deleteDestination,
  getPublicKey,
  getSubscriptions,
  createSubscription,
  createSubscriptionFilter,
  getSubscription,
  updateSubscription,
  deleteSubscription,
  getSubscriptionFilter,
  deleteSubscriptionFilter,
  disableSubscription,
  enableSubscription,
  testSubscription,
  getTopic,
  getTopics,
  type UpdateConfigData,
  type GetDestinationsData,
  type CreateDestinationData,
  type GetDestinationData,
  type UpdateDestinationData,
  type DeleteDestinationData,
  type GetPublicKeyData,
  type GetSubscriptionsData,
  type CreateSubscriptionData,
  type CreateSubscriptionFilterData,
  type GetSubscriptionData,
  type UpdateSubscriptionData,
  type DeleteSubscriptionData,
  type GetSubscriptionFilterData,
  type DeleteSubscriptionFilterData,
  type DisableSubscriptionData,
  type EnableSubscriptionData,
  type TestSubscriptionData,
  type GetTopicData,
  type GetTopicsData,
} from "../../generated/notification/index.js";

/** Typed notification REST wrapper. One method per operationId over the generated hey-api client. */
export class NotificationClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: CommunicationConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.notificationBaseUrl ?? "https://api.ebay.com/commerce/notification/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getConfig(
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getConfig({
        client: this.client,
        throwOnError: true,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateConfig(
    body: UpdateConfigData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateConfig({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getDestinations(
    query?: GetDestinationsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getDestinations({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createDestination(
    body: CreateDestinationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createDestination({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getDestination(
    destinationId: NonNullable<GetDestinationData["path"]>["destination_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getDestination({
        client: this.client,
        throwOnError: true,
        path: { destination_id: destinationId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateDestination(
    destinationId: NonNullable<UpdateDestinationData["path"]>["destination_id"],
    body: UpdateDestinationData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateDestination({
        client: this.client,
        throwOnError: true,
        path: { destination_id: destinationId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteDestination(
    destinationId: NonNullable<DeleteDestinationData["path"]>["destination_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteDestination({
        client: this.client,
        throwOnError: true,
        path: { destination_id: destinationId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getPublicKey(
    publicKeyId: NonNullable<GetPublicKeyData["path"]>["public_key_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getPublicKey({
        client: this.client,
        throwOnError: true,
        path: { public_key_id: publicKeyId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getSubscriptions(
    query?: GetSubscriptionsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSubscriptions({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async createSubscription(
    body: CreateSubscriptionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createSubscription({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async createSubscriptionFilter(
    subscriptionId: NonNullable<CreateSubscriptionFilterData["path"]>["subscription_id"],
    body: CreateSubscriptionFilterData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      createSubscriptionFilter({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async getSubscription(
    subscriptionId: NonNullable<GetSubscriptionData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async updateSubscription(
    subscriptionId: NonNullable<UpdateSubscriptionData["path"]>["subscription_id"],
    body: UpdateSubscriptionData["body"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      updateSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json" },
      })
    );
  }

  async deleteSubscription(
    subscriptionId: NonNullable<DeleteSubscriptionData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getSubscriptionFilter(
    filterId: NonNullable<GetSubscriptionFilterData["path"]>["filter_id"],
    subscriptionId: NonNullable<GetSubscriptionFilterData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSubscriptionFilter({
        client: this.client,
        throwOnError: true,
        path: { filter_id: filterId, subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async deleteSubscriptionFilter(
    filterId: NonNullable<DeleteSubscriptionFilterData["path"]>["filter_id"],
    subscriptionId: NonNullable<DeleteSubscriptionFilterData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      deleteSubscriptionFilter({
        client: this.client,
        throwOnError: true,
        path: { filter_id: filterId, subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async disableSubscription(
    subscriptionId: NonNullable<DisableSubscriptionData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      disableSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async enableSubscription(
    subscriptionId: NonNullable<EnableSubscriptionData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      enableSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async testSubscription(
    subscriptionId: NonNullable<TestSubscriptionData["path"]>["subscription_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      testSubscription({
        client: this.client,
        throwOnError: true,
        path: { subscription_id: subscriptionId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getTopic(
    topicId: NonNullable<GetTopicData["path"]>["topic_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTopic({
        client: this.client,
        throwOnError: true,
        path: { topic_id: topicId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getTopics(
    query?: GetTopicsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getTopics({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
