"use client";

import { useState, useEffect } from "react";
import Slider from "react-slick";
import Select from "react-select";
import style from "./AchievFilterBar.module.scss";
import { useTranslations } from "next-intl"; // i18n
// store
import { useAchievementsStore } from "@/app/store/achievements.store";

export default function AchievFilterBar() {
  const [slidesToShow, setSlidesToShow] = useState(3);
  // store
  const setActiveTab = useAchievementsStore((s) => s.setActiveTab);
  const activeTab = useAchievementsStore((s) => s.activeTab);
  const t = useTranslations("AchievFilterBar"); // i18n

  // slider
  useEffect(() => {
    const w = window.innerWidth;
    if (w < 500) setSlidesToShow(1.2);
    else if (w < 1024) setSlidesToShow(2);
    else setSlidesToShow(3);
  }, []);

  const cards = [
    { no: "01", title: t("all_achievements"), count: 134 },
    { no: "02", title: t("platform_achievements"), count: 56 },
    { no: "03", title: t("specialist_achievements"), count: 23 },
  ];

  const settings = {
    dots: false,
    infinite: false,
    speed: 400,
    swipeToSlide: true,
    slidesToShow,
    slidesToScroll: 1,
    arrows: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 500, settings: { slidesToShow: 1.2 } },
    ],
  };

  return (
    <footer className={style.AchievFilterBar}>
      <section className={style.sliderWrap}>
        <Slider {...settings} className={style.slider}>
          {cards.map((c, i) => (
            <div key={c.no} className={style.slickSlide}>
              <button
                data-
                className={`${style.AchievFilterBar__btn_item} ${
                  activeTab === i ? style.isActive : ""
                }`}
                onClick={() => {
                  setActiveTab(i as 0 | 1 | 2);
                }}
              >
                <h3>{c.no}</h3>
                <div>
                  <p>{c.title}</p>
                  <div>{c.count}</div>
                </div>
              </button>
            </div>
          ))}
        </Slider>
      </section>

      <section className={style.AchievFilterBar__select_wrap}>
        <Select
          instanceId="rank-select"
          inputId="rank-input"
          name="rank"
          classNamePrefix="rank"
          options={[
            { value: "all", label: t("All_rang") },
            { value: "1", label: t("1_rang") },
            { value: "2", label: t("2_rang") },
            { value: "3", label: t("3_rang") },
          ]}
          defaultValue={{ value: "all", label: t("All_rang") }}
          isSearchable={false}
          onChange={(opt) => console.log(opt?.value)}
        />
      </section>
    </footer>
  );
}
