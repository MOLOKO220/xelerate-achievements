// src/app/store/achievements.store.ts
import { create } from "zustand";
import { initialAchievements } from "./achievements.data";

export type AchievementStatus = "completed" | "in_progress" | "locked";

export interface Achievement {
  id: string;
  title: {
    ru: string;
    en: string;
    uk: string;
  };
  description: {
    ru: string;
    en: string;
    uk: string;
  };
  category: "platform" | "specialist";
  rank: 1 | 2 | 3;
  progress: { current: number; total: number };
  status: AchievementStatus;
}

interface AchievementsState {
  achievements: Achievement[];
  activeTab: 0 | 1 | 2;
  filtered: Achievement[];
  setActiveTab: (tab: 0 | 1 | 2) => void;
}

export const useAchievementsStore = create<AchievementsState>((set, get) => ({
  achievements: initialAchievements,
  activeTab: 0,
  filtered: initialAchievements,
  setActiveTab: (tab) => {
    const { achievements } = get();
    let filtered = achievements;
    if (tab === 1)
      filtered = achievements.filter((a) => a.category === "platform");
    if (tab === 2)
      filtered = achievements.filter((a) => a.category === "specialist");
    set({ activeTab: tab, filtered });
  },
}));
