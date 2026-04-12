import { create } from "zustand";
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = "AIzaSyCVi1JAw9U3f6nuP318MS9cC_41-AhrDFA"
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const problemData = create((set) => ({
  // Data for the current problem
  activeProblem: {
    id: null,
    title: "",
    testCases: [],
  },

  result:[],
  // The code currently in the Monaco editor
  userCode: "",

  loading:false,

  Setloading:(res)=>set({loading:res}),

  //Action to store testcase output
  setResult:(res)=>set({result:res}),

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
   
    const { activeProblem, userCode, setResult ,Setloading } = problemData.getState();

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Act as a code judge. I will provide a function and multiple test cases.
        Return ONLY a JSON array indicating if each test case passed.
    
        User Code: ${userCode}
        Test Cases: ${JSON.stringify(activeProblem.testCases)}
    
         Response format: [{"output": "...", "expected": "..."}]`,
      });
      //Response format: [{"input": "...", "passed": true, "output": "...", "expected": "..."}]`,

         setResult(response.text.replace(/```json|```/g, "").trim());
         Setloading(false)

    } catch (error) {
      console.error("Submission failed", error);
    }
  },


}));
