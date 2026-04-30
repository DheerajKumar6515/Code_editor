import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function POST(req) {
  const { code, problem, lastError } = await req.json();
  const prompt = `You are a technical interview coach. Two users are collaborating on this LeetCode problem:
         PROBLEM:${problem}
         CURRENT CODE:${code}
         LAST ERROR (if any):${lastError}

         TASK:Provide a short, 1-line hint.
         STRIC RULE:Do Not give the code solution.
         Focus on logic, edge cases, or Big O complexity.`;

  //handle latency
  try {
    const response = await Promise.race([
      ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("TIMEOUT_ERROR")), 15000))
    ]);

    return new Response(JSON.stringify({ hint: response.text }), {
      status: 200,
    });
  } catch (error) {
    if (error.message === "TIMEOUT_ERROR") {
      console.log("Latency Error: Gemini took too long.");
    } else {
      return new Response(JSON.stringify({ error: "AI failed to respond" }), {
        status: 500,
      });
    }
  }
}
