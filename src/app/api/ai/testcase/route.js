import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function POST(req) {
  const { problemStatement, currentCode } = await req.json();
  const prompt = `You are a QA Automation Engineer. Based on the LeetCode prolem and the user's current logic, generate 3 critical edge cases that might break the code.

        Problem:${problemStatement}
        User's Code:${currentCode}

        Return the response ONLY as a JSON array of objects with this structure:
        [{"input":"...", "target":"...", "output":"...", "exceptation":"..."}]

        Focus on: Empty inputs, extremely large values, duplicates, and negative numbers.`;

  //handle latency error

  try {
    const response = await Promise.race([
      ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("TIMEOUT_ERROR")), 15000),
      ),
    ]);

    const cleanJson = response.text.replace(/```json|```/g, "");
    const testcase = JSON.parse(cleanJson);
    return new Response(JSON.stringify({ testcase }), {
      status: 200,
    });
  } catch (error) {
    if (error.message === "TIMEOUT_ERROR") {
      console.log("Latency Error: Gemini took too long.");
    } else {
      return new Response(
        JSON.stringify({ error: "Failed to generate cases." }),
        {
          status: 500,
        },
      );
    }
  }
}
