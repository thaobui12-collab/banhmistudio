import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ProgressState = {
  completed: string[];
  streak: number;
  toggleLesson: (id: string) => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      completed: [],
      streak: 3,
      toggleLesson: (id) => set((state) => ({
        completed: state.completed.includes(id)
          ? state.completed.filter((item) => item !== id)
          : [...state.completed, id],
      })),
    }),
    { name: "tieng-viet-progress", storage: createJSONStorage(() => AsyncStorage) },
  ),
);
