"use client";
import { useAchievementsStore } from "@/app/store/achievements.store";
import HeaderAchiv from "@/app/components/HeaderAchiv/HeaderAchiv";
import AchievementsRail from "@/app/components/AchievementsRail/AchievementsRail";
import AchievementCard from "@/app/components/AchievementCard/AchievementCard";

export default function Page() {
  const achievements = useAchievementsStore((s) => s.achievements);
  const activeTab = useAchievementsStore((s) => s.activeTab);

  const platformItems = achievements.filter((a) => a.category === "platform");
  const specialistItems = achievements.filter(
    (a) => a.category === "specialist"
  );

  const showPlatform = activeTab === 0 || activeTab === 1;
  const showSpecialist = activeTab === 0 || activeTab === 2;

  return (
    <main className="container">
      <HeaderAchiv />

      {showPlatform && platformItems.length > 0 && (
        <AchievementsRail
          type="platform"
          items={platformItems}
          renderItem={(a) => <AchievementCard key={a.id} data={a} />}
        />
      )}

      {showSpecialist && specialistItems.length > 0 && (
        <AchievementsRail
          type="specialist"
          items={specialistItems}
          renderItem={(a) => <AchievementCard key={a.id} data={a} />}
        />
      )}
    </main>
  );
}
