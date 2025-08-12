import style from "./AchievementCard.module.scss";
import { Achievement } from "@/app/store/achievements.store";
import { useLocale } from "next-intl";
import clsx from "clsx";

type Locale = "ru" | "en" | "uk";
type Props = { data: Achievement };

export default function AchievementCard({ data }: Props) {
  const locale = useLocale() as Locale;

  return (
    <article
      className={clsx(
        style.AchievementCard,
        data.status === "locked" && style.locked,
        data.status === "in_progress" && style.in_progress,
        data.status === "completed" && style.completed
      )}
    >
      <main>
        {data.status !== "locked" ? (
          <img src="CartMain.svg" alt="" />
        ) : (
          <img src="CartMainLoked.svg" alt="" />
        )}
        <img className={style.warning} src="warning.svg" alt="" />
      </main>

      <footer>
        <h5>{data.title[locale]}</h5>

        {data.status !== "in_progress" && <p>{data.description[locale]}</p>}

        {data.status === "in_progress" && (
          <div className={style.progressWrap}>
            <div className={style.progressHeader}>
              <span>{data.title[locale]}</span>
              <span>
                {data.progress.current} / {data.progress.total}
              </span>
            </div>
            <div className={style.progressBar}>
              <div
                className={style.progressFill}
                style={{
                  width: `${
                    (data.progress.current / data.progress.total) * 100
                  }%`,
                }}
              />
            </div>
          </div>
        )}
      </footer>
    </article>
  );
}
