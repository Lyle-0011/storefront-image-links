import OpenAI from "openai";
import { z } from "zod";

const inputSchema = z.object({ prompt: z.string().min(8) });
const key = process.env.INFRAI_API_KEY;
const ai = new OpenAI({ apiKey: key ?? "", baseURL: "https://api.infrai.cc/v1" });

export function imageData(response: { data?: Array<{ b64_json?: string }> }): string {
  const encoded = response.data?.[0]?.b64_json;
  if (!encoded) throw new Error("Image generation returned no image data");
  return encoded;
}

export async function createProductImage(raw: unknown): Promise<string> {
  const request = inputSchema.parse(raw);
  if (!key) throw new Error("Set INFRAI_API_KEY before running the example.");
  const generated = await ai.images.generate({ model: "auto", prompt: request.prompt, response_format: "b64_json" });
  return imageData(generated);
}

if (process.argv[1]?.endsWith("storefront_image_service.ts")) {
  const prompt = process.env.PRODUCT_IMAGE_PROMPT ?? "A clean studio product photo for a storefront hero banner";
  createProductImage({ prompt })
    .then((base64) => console.log(JSON.stringify({ image_base64: base64 })))
    .catch((error) => { console.error(error); process.exitCode = 1; });
}
