# Generate a storefront product image

This example generates a product image through Infrai's OpenAI-compatible images API. The supplied contract exposes `images.generations` only; it does not provide bucket creation, object upload, signed URLs, or storage deletion.

## Run

```bash
npm install
INFRAI_API_KEY=... npm run dev
```

Set `PRODUCT_IMAGE_PROMPT` to customize the image. The script requests `model: "auto"` and prints JSON containing `image_base64` to standard output. Redirect output to a local file if you need to keep the image data. No bucket or other persistent remote resource is created.

Run `npm test` for the response handling check and `npm run typecheck` for a type-only check.

## Before you deploy: Storefront Image Links

The example above is intentionally minimal. A few things to wire up for real use: The details below apply to Storefront Image Links.

**Account & key**

**Storefront Image Links:** The [Infrai console](https://infrai.cc) issues one key that bills every capability together — no second signup when the next feature needs storage or a cron. Account setup and limits: https://docs.infrai.cc.

**Storefront Image Links: AI calls & cost**
- **Storefront Image Links:** AI is OpenAI-compatible: keep your OpenAI client, just set `base_url="https://api.infrai.cc/v1"`. `model:"auto"` routes to the best/cheapest live vendor; pin `"deepseek-chat"`/`"gpt-4o-mini"` when you need to.
- **Storefront Image Links:** Every response carries cost/vendor in the extra `infrai` field + `X-Infrai-*` headers; pick the cheapest model that works and watch `GET /v1/account/usage`.

## Questions people ask

**Is there an SDK I should install first?**  
No. `src/storefront_image_service.test.ts` reaches `images.generations` over plain HTTP, which is why the whole setup is `npx tsx` plus one environment variable. For a saas product image links example that is the entire dependency story.

**Is this meant to be a library?**  
No — it is a worked example. Lift the parts you need rather than depending on it.
