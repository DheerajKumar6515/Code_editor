// import { create } from 'zustand';
// import { persist } from 'zustand/middleware';

// export const useCodeStore = create(
//   persist(
//     (set, get) => ({
//       // --- STATE ---
//       code: "// Write your solution here...",
//       language: "javascript",
//       activeTestCaseId: 0,
//       _hasHydrated: false,
      
//       // Default Test Cases (Usually fetched from an API later)
//       testCases: [
//         { id: 0, input: "[2,7,11,15], target = 9", expected: "[0,1]" },
//         { id: 1, input: "[3,2,4], target = 6", expected: "[1,2]" },
//         { id: 2, input: "[3,3], target = 6", expected: "[0,1]" },
//       ],

//       // Execution Results
//       results: null, // Stores { status: 'passed' | 'failed', output: [] }
//       isRunning: false,

//       // --- ACTIONS ---
//       setHasHydrated: (state) => set({ _hasHydrated: state }),

//       setCode: (newCode) => set({ code: newCode }),
      
//       setLanguage: (lang) => set({ language: lang }),

//       setActiveTestCase: (id) => set({ activeTestCaseId: id }),

//       setTestResults: (res) => set({ results: res, isRunning: false }),

//       runCode: async () => {
//         set({ isRunning: true });
        
//         // This is where you'd call your Judge0 or backend API
//         console.log("Executing code:", get().code);
        
//         // Simulating an API delay
//         setTimeout(() => {
//           set({ 
//             isRunning: false, 
//             results: { status: 'Accepted', runtime: '56ms' } 
//           });
//         }, 1500);
//       },
//     }),
//     {
//       name: 'code-storage', // Key for localStorage
//       partialize: (state) => ({ code: state.code, language: state.language }), // Only persist code/lang
//       onRehydrateStorage: () => (state) => {
//         state.setHasHydrated(true);
//       },
//     }
//   )
// );