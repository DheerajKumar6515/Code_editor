import { create } from "zustand";

export const useListstore=create((set)=>({
    status:"Status",
    difficulty:"Difficulty",
    topics:"Topics",   
    language:"Language",
    setStatus: (status) => set({ status: status }),
    setDifficutty:(diff)=>set({difficulty:diff}),
    setTopics:(topic)=>set({topics:topic}),
    setLanguage:(lang)=>set({language:lang})
}))