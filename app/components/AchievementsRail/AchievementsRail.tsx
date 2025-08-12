"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import style from "./AchievementsRail.module.scss";
import { useTranslations } from "next-intl"; // i18n

const Slider = dynamic(() => import("react-slick"), { ssr: false });

type Props<T> = {
  type: "platform" | "specialist";
  items: T[];
  renderItem: (item: T, i: number) => React.ReactNode;
  className?: string;
};

function chunk<T>(arr: T[], size: number) {
  const res: T[][] = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

export default function AchievementsRail<T>({
  type,
  items,
  renderItem,
  className,
}: Props<T>) {
  const t = useTranslations("AchievementsRail"); // i18n
  const title =
    type === "platform" ? t("platform_title") : t("specialist_title");

  const [isSlider, setIsSlider] = useState(false);
  const [cols, setCols] = useState<1 | 2 | 3>(3);
  const rows = 2;

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w < 460) {
        setIsSlider(true);
        setCols(1);
      } // 2x2
      else if (w < 1024) {
        setIsSlider(true);
        setCols(3);
      } // 3x2
      else {
        setIsSlider(false);
        setCols(3);
      }
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  const pages = useMemo(() => {
    const perPage = cols * rows;
    return isSlider ? chunk(items, perPage) : [];
  }, [items, isSlider, cols]);

  const sliderSettings = useMemo(
    () => ({
      dots: true,
      infinite: false,
      speed: 400,
      swipeToSlide: true,
      arrows: false,
      slidesToShow: 1.5,
      slidesToScroll: 1,
    }),
    []
  );

  return (
    <section className={`${style.AchievementsRail} ${className ?? ""}`}>
      <header className={style.head}>
        <h3 className={style.title}>{title}</h3>
        <span className={style.count}>{items.length}</span>
      </header>

      {isSlider ? (
        <Slider {...sliderSettings} className={style.sliderRoot}>
          {pages.map((page, pIdx) => (
            <div key={pIdx} className={style.page}>
              <div
                className={`${style.pageGrid} ${
                  cols === 2 ? style.cols2 : style.cols3
                }`}
              >
                {page.map((it, i) => (
                  <div key={i} className={style.cell}>
                    {renderItem(it, pIdx * cols * rows + i)}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <div className={style.grid}>
          {items.map((it, i) => (
            <div className={style.cell} key={i}>
              {renderItem(it, i)}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
