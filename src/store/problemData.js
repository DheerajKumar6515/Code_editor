import { create } from "zustand";
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
//const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const problemData = create((set) => ({
  // Data for the current problem
  activeProblem: {
    id: null,
    title: "",
    testCases: [],
  },

  result: [],
  // The code currently in the Monaco editor
  userCode: "",

  //Loading animation for run button
  loading: false,

  //Loading animation for submit button
  subLoading:false,

  // inc/dec problem
  count: 0,
 
  Setcount:(res)=>set({count:res}),

  Setloading: (res) => set({ loading: res }),

  SetsubLoading: (res) => set({ subLoading: res }),

  //Action to store testcase output
  setResult: (res) => set({ result: res }),

  // Actions to update the store
  setActiveProblem: (problem) =>
    set({
      activeProblem: problem,
      // When a new problem is set, you might want to reset the code
      userCode: problem.defaultCode || "// Write your code here",
    }),

  setUserCode: (code) => set({ userCode: code }),

  // Action for when the user clicks 'Submit'
  submitSolution: async () => {
    const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
    const { activeProblem, userCode, setResult, Setloading } =
      problemData.getState();
    //handle submit task with queue
    // try {
    //   Setloading(true);

      //submit to Queue
    //   const res = await fetch("/api/submit", {
    //     method:'POST',
    //     headers:{ 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ userCode, activeProblem }),
    //   });
    //   console.log(res)
    //   if (!res.ok) {
    //         const errorData = await res.json().catch(() => ({ error: "Unknown error occurred" }));
    //         console.error("Server Error:", errorData.error);
    //         return;
    //     }

    //   const data = await res.json();
    //   const jobId=data.jobId;
      
    //   const pollInterval = setInterval(async () => {
    //     const statusRes = await fetch(`/api/checkStatus?jobId=${jobId}`);
    //     if (!statusRes.ok) {
    //   console.log("Waiting for server...");
    //   return;
    // }
    //     let data;
    //     if (res.ok) {
    //        data = await res.json();
    //     } else {
    //       console.error("Server returned an error");
    //     }

    //     if (data.status === "completed") {
    //       clearInterval(pollInterval);
    //       //setResult(data.result);
    //       console.log(data.result);
    //       Setloading(false);
    //     }
    //   }, 2000);
    // } catch (err) {
    //   Setloading(false);
    //   console.error(err);
    // }

    //handle submit task witout queue

    const prompt = `Act as a code judge. I will provide a function andmultiple test cases.
    Return ONLY a JSON array indicating if each test case passed.

    User Code: ${userCode}
    Test Cases: ${JSON.stringify(activeProblem.testCases)}

    Response format: [{"output": "...", "expected": "..."}]`;

    //new submit code with handle latency
    try {
      Setloading(true);

      //promise race
      const response = await Promise.race([
        ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        }),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("TIMEOUT_ERROR")), 15000),
        ),
      ]);

      const resultText = response.text.replace(/```json|```/g, "").trim();
      setResult(resultText);
      Setloading(false);
    } catch (error) {
      Setloading(false);
      //handle error
      if (error.message === "TIMEOUT_ERROR") {
        console.error("Latency Error: Gemini took too long.");
        setResult(
          JSON.stringify([
            { error: "Server is slow. Please try again after some time." },
          ]),
        );
      } else {
        console.error("Submission failed", error);
        setResult(
          JSON.stringify([
            { error: "Something went wrong. Please check your code." },
          ]),
        );
      }
    }

    // submit code with no latency
    // try {
    //   const response = await ai.models.generateContent({
    //     model: "gemini-2.5-flash",
    //     contents: `Act as a code judge. I will provide a function and multiple test cases.
    //     Return ONLY a JSON array indicating if each test case passed.

    //     User Code: ${userCode}
    //     Test Cases: ${JSON.stringify(activeProblem.testCases)}

    //      Response format: [{"output": "...", "expected": "..."}]`,
    //   });
    //   //Response format: [{"input": "...", "passed": true, "output": "...", "expected": "..."}]`,

    //      setResult(response.text.replace(/```json|```/g, "").trim());
    //      Setloading(false)

    // } catch (error) {
    //   console.error("Submission failed", error);
    // }
  }
}));
