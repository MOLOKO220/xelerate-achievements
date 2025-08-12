"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import style from "./LanguageSwitcher.module.scss";

const locales = [
  { icon: "/ua.svg", lang: "uk" },
  { icon: "/gb.svg", lang: "en" },
  { icon: "/ru.svg", lang: "ru" },
];

export default function LanguageSwitcher() {
  const pathname = usePathname();

  return (
    <aside className={style.LanguageSwitcher}>
      {locales.map(({ icon, lang }) => {
        const segments = pathname.split("/");
        segments[1] = lang;
        const newPath = segments.join("/");

        return (
          <Link key={lang} href={newPath} prefetch={false}>
            <Image src={icon} alt={lang} width={24} height={16} />
          </Link>
        );
      })}
    </aside>
  );
}
