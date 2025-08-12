"use client";
import { useTranslations } from "next-intl";
import style from "./AchievStats.module.scss";

export default function AchievStats() {
  const t = useTranslations("AchievStats"); // i18n

  const rangData = [
    { text: t("rang1"), number: 8 },
    { text: t("rang2"), number: 3 },
    { text: t("rang3"), number: 4 },
    { text: t("closedAchive"), number: 134 },
  ];
  return (
    <aside className={style.AchievStats}>
      {rangData.map((el) => {
        return (
          <div key={el.text}>
            <h6>{el.number}</h6>
            <p>{el.text}</p>
          </div>
        );
      })}
    </aside>
  );
}
