import { create } from "zustand";
import type { College } from "@/types";

interface CompareState {
  selectedColleges: College[];
  addCollege: (college: College) => void;
  removeCollege: (id: string) => void;
  clearAll: () => void;
  isSelected: (id: string) => boolean;
  canAdd: boolean;
}

export const useCompareStore = create<CompareState>()((set, get) => ({
  selectedColleges: [],
  addCollege: (college) => {
    const { selectedColleges } = get();
    if (
      selectedColleges.length < 3 &&
      !selectedColleges.some((c) => c.id === college.id)
    ) {
      const updated = [...selectedColleges, college];
      set({ selectedColleges: updated, canAdd: updated.length < 3 });
    }
  },
  removeCollege: (id) => {
    set((state) => {
      const updated = state.selectedColleges.filter((c) => c.id !== id);
      return { selectedColleges: updated, canAdd: updated.length < 3 };
    });
  },
  clearAll: () => set({ selectedColleges: [], canAdd: true }),
  isSelected: (id) => get().selectedColleges.some((c) => c.id === id),
  canAdd: true,
}));
