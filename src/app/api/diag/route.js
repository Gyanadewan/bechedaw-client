import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function describe(e) {
  const chain = [];
  let c = e;
  for (let i = 0; c && i < 6; i++) {
    chain.push(`${c?.name}: ${String(c?.message).slice(0, 400)}`);
    c = c?.cause;
  }
  return chain.join(" <= ");
}

async function attempt(label, fn, out) {
  try {
    const v = await fn();
    out[label] = { ok: true, value: String(v).slice(0, 500) };
  } catch (e) {
    out[label] = { ok: false, error: describe(e) };
  }
}

export async function GET() {
  const out = {};
  const apiKey = process.env.GEMINI_API_KEY;
  const model = "gemini-3.5-flash-lite";
  out.globals = {
    fetchName: globalThis.fetch?.name,
    requestName: globalThis.Request?.name,
    nodeEnv: process.version,
    geminiModel: process.env.GEMINI_MODEL,
    apiKeyPrefix: (process.env.GEMINI_API_KEY || "").slice(0, 4),
    apiKeyLen: (process.env.GEMINI_API_KEY || "").length,
  };

  await attempt("A_fetch_models_url_string", async () => {
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    return `status=${r.status} body=${(await r.text()).slice(0, 200)}`;
  }, out);

  await attempt("B_fetch_models_Request_obj", async () => {
    const req = new Request(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    const r = await fetch(req);
    return `status=${r.status} body=${(await r.text()).slice(0, 200)}`;
  }, out);

  await attempt("C_fetch_interactions_url_init", async () => {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        model,
        system_instruction: "You are a helpful assistant. Reply briefly.",
        input: "Visitor: Hello, what is BecheDaw?",
        store: false,
        generation_config: { max_output_tokens: 100, thinking_level: "low" },
      }),
    });
    return `status=${r.status} body=${(await r.text()).slice(0, 400)}`;
  }, out);

  await attempt("D_fetch_interactions_Request_clone", async () => {
    const req = new Request("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        model,
        system_instruction: "You are a helpful assistant. Reply briefly.",
        input: "Visitor: Hello, what is BecheDaw?",
        store: false,
        generation_config: { max_output_tokens: 100, thinking_level: "low" },
      }),
    });
    const cloned = req.clone();
    const r = await fetch(cloned);
    return `status=${r.status} body=${(await r.text()).slice(0, 400)}`;
  }, out);

  const ai = new GoogleGenAI({ apiKey });

  await attempt("E_sdk_generateContent_lite", async () => {
    const r = await ai.models.generateContent({
      model,
      contents: "Say hello briefly.",
      config: { maxOutputTokens: 100 },
    });
    return `text=${r.text}`;
  }, out);

  await attempt("F_sdk_interactions_lite", async () => {
    const r = await ai.interactions.create({
      model,
      system_instruction: "You are a helpful assistant. Reply briefly.",
      input: "Visitor: Hello, what is BecheDaw?",
      store: false,
      generation_config: { max_output_tokens: 100, thinking_level: "low" },
    }, { maxRetries: 0 });
    return `output_text=${r.output_text}`;
  }, out);

  await attempt("G_fetch_models_Request_clone", async () => {
    const req = new Request(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`
    );
    const r = await fetch(req.clone());
    return `status=${r.status} body=${(await r.text()).slice(0, 200)}`;
  }, out);

  const envModel = process.env.GEMINI_MODEL || "gemini-3.8-flash";

  await attempt("H_sdk_interactions_envModel_maxRetries0", async () => {
    const r = await ai.interactions.create({
      model: envModel,
      system_instruction: "You are a helpful assistant. Reply briefly.",
      input: "Visitor: Hello, what is BecheDaw?",
      store: false,
      generation_config: { max_output_tokens: 100, thinking_level: "low" },
    }, { maxRetries: 0 });
    return `output_text=${r.output_text}`;
  }, out);

  await attempt("I_sdk_interactions_envModel_defaultRetries", async () => {
    const r = await ai.interactions.create({
      model: envModel,
      system_instruction: "You are a helpful assistant. Reply briefly.",
      input: "Visitor: Hello, what is BecheDaw?",
      store: false,
      generation_config: { max_output_tokens: 100, thinking_level: "low" },
    });
    return `output_text=${r.output_text}`;
  }, out);

  await attempt("J_fetch_interactions_envModel", async () => {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        model: envModel,
        system_instruction: "You are a helpful assistant. Reply briefly.",
        input: "Visitor: Hello, what is BecheDaw?",
        store: false,
        generation_config: { max_output_tokens: 100, thinking_level: "low" },
      }),
    });
    return `status=${r.status} body=${(await r.text()).slice(0, 400)}`;
  }, out);

  return NextResponse.json(out);
}
