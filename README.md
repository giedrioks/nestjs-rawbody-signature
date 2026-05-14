# nestjs-rawbody-signature

NestJS webhook endpoint that verifies request signatures using HMAC-SHA256 over the raw request body.

## Run locally

```bash
npm install
npm start
```

Server starts on `http://localhost:3000`.

## Test the endpoint

### Valid request (returns 200)

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -H "x-signature: p39SmZomUZGHwwlT4Vfs5t6lei/VpjI42tb560iLgb8=" \
  -d '{ "amount": 0.0 }'
```

### Invalid signature (returns 401)

```bash
curl -X POST http://localhost:3000/webhook \
  -H "Content-Type: application/json" \
  -H "x-signature: invalidsignature" \
  -d '{ "amount": 0.0 }'
```

## How the signature is computed

```js
crypto.createHmac("sha256", "some_public_key")
  .update(rawBodyBuffer)
  .digest("base64")
```

The signature covers the exact raw bytes of the request body. Changing any character (including whitespace) produces a different signature.
