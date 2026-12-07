import type { Metadata } from "next";
import Link from "next/link";
import { getClickCounts } from "@/lib/clicks";
import { links } from "@/data/profile";

export const metadata: Metadata = {
  title: "클릭 통계 | 링크나무",
  robots: { index: false }, // 검색엔진에 노출하지 않음
};

// 매번 DB에서 최신 숫자를 읽어오도록 (빌드 때 고정되지 않게)
export const dynamic = "force-dynamic";

const glass =
  "rounded-3xl border border-white/70 bg-white/45 shadow-[0_8px_24px_-12px_rgba(120,72,40,0.25),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)]";

export default async function StatsPage() {
  const counts = await getClickCounts();
  const rows = links.map((l) => ({ ...l, count: counts?.[l.id] ?? 0 }));
  const total = rows.reduce((sum, r) => sum + r.count, 0);
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-7 pb-20 pt-10 sm:px-8 sm:pt-14">
      <Link
        href="/"
        className="text-sm text-stone-500 transition hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
      >
        ← 메인으로
      </Link>

      <h1 className="mt-8 text-[26px] font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        클릭 통계
      </h1>

      {counts === null ? (
        <p className={`${glass} mt-8 px-6 py-5 text-[15px] text-stone-600 dark:text-stone-300`}>
          데이터베이스에 연결하지 못했어요. 환경 변수(MONGODB_URI)와 Atlas 접속 설정을 확인해 주세요.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[15px] text-stone-600 dark:text-stone-400">
            전체 <span className="font-semibold text-stone-900 dark:text-stone-50">{total.toLocaleString()}</span>회
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {rows.map((r) => (
              <li key={r.id} className={`${glass} px-6 py-5`}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[15px] font-medium text-stone-800 dark:text-stone-100">{r.title}</span>
                  <span className="text-[15px] tabular-nums text-stone-600 dark:text-stone-300">
                    {r.count.toLocaleString()}회
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-900/[0.06] dark:bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-orange-300 to-rose-300 dark:from-orange-400/70 dark:to-rose-400/70"
                    style={{ width: `${(r.count / max) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}
