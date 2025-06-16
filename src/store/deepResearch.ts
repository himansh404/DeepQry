import {create} from "zustand";

export const useDeepResearchStore = create((set)=>({
    topic:"",
    questions:[],
    setTopic: (topic:string) => set({topic}),
    setQuestions: (questions:string[]) => set({questions})
}));