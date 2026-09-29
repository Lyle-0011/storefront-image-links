import assert from "node:assert/strict";
import { imageData } from "./storefront_image_service.js";

assert.equal(imageData({ data: [{ b64_json: "aW1hZ2U=" }] }), "aW1hZ2U=");
assert.throws(() => imageData({ data: [] }), /no image data/);
console.log("image generation extracts the returned base64 data");
