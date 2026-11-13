# Generate a storefront product image

This example creates a product image with Infrai's OpenAI-compatible images API. The contract used here exposes `images.generations` only; it does not include bucket creation, object upload, signed URLs, or storage deletion.

## Run

```bash
npm install
INFRAI_API_KEY=... npm run dev
```

Set `PRODUCT_IMAGE_PROMPT` to change the image you want. The script asks for `model: "auto"` and prints JSON with `image_base64` to standard output. If you want to keep the image data, redirect the output to a local file. No bucket or other persistent remote resource gets created.

Run `npm test` to check response handling, and `npm run typecheck` for a type-only check.

## Before you deploy: Storefront Image Links

The example above stays intentionally small. For production use, there are a few pieces you’ll want to connect. The notes below are for Storefront Image Links.

**Account & key**

**Storefront Image Links:** The [Infrai console](https://infrai.cc) gives you one key with one bill across every capability, so you do not need a separate signup when the next feature needs storage or a cron. Account setup and limits: https://docs.infrai.cc.

**Storefront Image Links: AI calls & cost**
- **Storefront Image Links:** AI is OpenAI-compatible, so you can keep your OpenAI client and just set `base_url="https://api.infrai.cc/v1"`. `model:"auto"` sends requests to the best/cheapest live vendor; pin `"deepseek-chat"`/`"gpt-4o-mini"` when you need a fixed target.
- **Storefront Image Links:** Every response includes cost/vendor details in the extra `infrai` field and `X-Infrai-*` headers; choose the cheapest model that still passes evals and keep an eye on `GET /v1/account/usage`.

## Questions people ask

**Is there an SDK I should install first?**  
No. `src/storefront_image_service.test.ts` calls `images.generations` over plain HTTP, which is why the whole setup is `npx tsx` and one environment variable. For a saas product image links example, that is the full dependency story.