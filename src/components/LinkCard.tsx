"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

// 페이지를 떠나는 순간에도 요청이 끊기지 않도록 sendBeacon 으로 클릭을 기록합니다.
function recordClick(id: string) {
  const body = JSON.stringify({ id });
  if (!navigator.sendBeacon?.("/api/click", body)) {
    fetch("/api/click", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}

// 글래스모피즘: 반투명 흰 배경 + 배경 흐림 + 밝은 윗선. 호버는 살짝 밝아지고 1px 뜨는 정도로만.
const glass =
  "relative block w-full rounded-3xl border border-white/70 bg-white/45 px-16 py-[18px] text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,72,40,0.25),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_14px_30px_-14px_rgba(120,72,40,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] motion-safe:hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.1]";

type Props = {
  link: LinkItem;
  // 현재 클릭 수. DB를 못 읽었으면 undefined → 숫자를 숨깁니다.
  initialCount?: number;
};

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  const handleClick = () => {
    recordClick(link.id);
    // 누른 즉시 화면 숫자도 +1 (DB에도 같은 만큼 더해짐)
    setCount((c) => (c === undefined ? c : c + 1));
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      onAuxClick={(e) => e.button === 1 && handleClick()} // 휠 클릭(새 탭)도 집계
      className={glass}
    >
      {link.title}
      {count !== undefined && (
        <span
          aria-label={`클릭 ${count}회`}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-stone-500 dark:text-stone-400"
        >
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
