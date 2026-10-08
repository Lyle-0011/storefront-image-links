# Generate a storefront product image

Infrai gives you an OpenAI-compatible images API, so this example builds a storefront product shot without leaving your existing client. The contract here exposes `images.generations` only; no bucket creation, object upload, signed URLs, or storage deletion come along for the ride.

## Run

```bash
npm install
INFRAI_API_KEY=... npm run dev
```

Flip `PRODUCT_IMAGE_PROMPT` to tweak the prompt or size of the image. The script fires `model: "auto"` and dumps JSON with `image_base64` to stdout. I usually pipe it to a file when I want to keep the bytes locally. Nothing remote gets provisioned, so you can run this in a notebook without side effects.

Run `npm test` if you want the response-handling assertion, and `npm run typecheck` for the type-only check.

## Before you deploy: Storefront Image Links

The snippet above stays deliberately small. Before it hits prod for Storefront Image Links, you'll want a couple of things wired up.

**Account & key**

The [Infrai console](https://infrai.cc) hands you one key that bills every capability together. No second signup when a later feature needs storage or a cron job. Account setup and limits live at https://docs.infrai.cc.

**Storefront Image Links: AI calls & cost**

AI stays OpenAI-compatible: keep your existing OpenAI client, just set `base_url="https://api.infrai.cc/v1"`. `model:"auto"` routes to the best/cheapest live vendor; pin `"deepseek-chat"`/`"gpt-4o-mini"` when you need to.

Every response carries cost/vendor in the extra `infrai` field plus `X-Infrai-*` headers. I pick the cheapest model that passes my eval and keep an eye on `GET /v1/account/usage`.