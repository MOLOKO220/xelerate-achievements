"use client";
import { useTranslations } from "next-intl";
import style from "./AchievProgress.module.scss";

export default function AchievProgress() {
  const t = useTranslations("AchievProgress"); // i18n

  const percent = (18 / 143) * 100;

  return (
    <section className={style.AchievProgress}>
      <header>
        <div>
          <img src="./Star_AchievProgress.svg" alt="" />
          <h2>{t("title")}</h2>
        </div>
        <p>
          <span>18</span> / 143
        </p>
      </header>
      <main>
        <div className={style.fill} style={{ width: `${percent}%` }}></div>
        <div className={style.rest}></div>
      </main>
    </section>
  );
}
