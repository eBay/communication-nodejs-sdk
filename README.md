# Communication Node.js SDK

TypeScript client for eBay feedback, buyer-seller messages, and notifications.

## Requirements

- Node.js 18 or later
- An eBay user access token for the APIs you call

## Installation

From a checkout of this repository:

```bash
npm install
npm run build
```

## Usage

```typescript
import { CommunicationClient } from "@ebay/communication-nodejs-sdk";

const client = new CommunicationClient({
  accessToken: process.env.EBAY_ACCESS_TOKEN,
});
```

The facade exposes `client.feedback`, `client.message`, `client.notification`. Pass the token at runtime. Do not commit it.

## Support

Questions and defects can be reported through this repository's issue tracker.

## License

This project is licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE).
