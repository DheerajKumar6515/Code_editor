import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export async function POST(req){
    const {code,problem,lastError}=await req.json();

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are a technical interview coach. Two users are collaborating on this LeetCode problem:

         PROBLEM:${problem}
         CURRENT CODE:${code}
         LAST ERROR (if any):${lastError}

         TASK:Provide a short, 1-line hint.
         STRIC RULE:Do Not give the code solution.
         Focus on logic, edge cases, or Big O complexity.
        `,
      });
    
        return new Response(JSON.stringify({hint:response.text}),{
            status:200,
        });

    } catch (error) {
      return new Response(JSON.stringify({error:'AI failed to respond'}),{
            status:500,
        });
    }
  }
