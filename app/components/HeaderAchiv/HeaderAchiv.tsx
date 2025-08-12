"use client";
import { useTranslations } from "next-intl";
import AchievProgress from "../AchievProgress/AchievProgress";
import AchievStats from "../AchievStats/AchievStats";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import AchievFilterBar from "../AchievFilterBar/AchievFilterBar";
import style from "./HeaderAchiv.module.scss";

export default function HeaderAchiv() {
  const t = useTranslations("HeaderAchiv");

  return (
    <header className={style.HeaderAchiv}>
      <header>
        <h1>{t("title")}</h1>
        <p>{t("subtitle")}</p>
      </header>
      <main>
        <AchievProgress />
        <AchievStats />
      </main>
      <AchievFilterBar />
      <span className={style.LanguageSwitcher__wrap}>
        <LanguageSwitcher />
      </span>
    </header>
  );
}
