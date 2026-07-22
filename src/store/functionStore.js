import { create } from "zustand";

export const functionStore=create((set)=>({
    functions:{},
    setFunctions:(obj)=>set({functions:obj})
}))