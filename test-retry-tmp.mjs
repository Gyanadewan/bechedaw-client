import fs from "node:fs";
import { GoogleGenAI } from "@google/genai";

for (const line of fs.readFileSync(".env", "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([\w.]+)\s*=\s*(.*)?\s*$/);
  if (m && !line.trim().startsWith("#")) process.env[m[1]] = (m[2] || "").replace(/^["']|["']$/g, "");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

for (const model of ["gemini-3.8-flash", "gemini-3.5-flash-lite"]) {
  const started = Date.now();
  try {
    const r = await ai.models.generateContent({
      model,
      contents: "Visitor: Hello, what is BecheDaw? Reply briefly.",
      config: {
        systemInstruction: "You are a helpful assistant. Reply briefly.",
        maxOutputTokens: 100,
        httpOptions: { retryOptions: { attempts: 1 } },
      },
    });
    console.log(`SUCCESS ${model} in ${Date.now() - started}ms text=${String(r.text).slice(0, 120)}`);
  } catch (e) {
    console.log(`FAILED ${model} in ${Date.now() - started}ms name=${e?.name} status=${e?.status} message=${String(e?.message).slice(0, 250)}`);
  }
}
