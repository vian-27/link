import type { LinkItem } from "@/data/profile";

// 글래스모피즘: 반투명 흰 배경 + 배경 흐림 + 밝은 윗선. 호버는 살짝 밝아지고 1px 뜨는 정도로만.
const glass =
  "block w-full rounded-3xl border border-white/70 bg-white/45 px-6 py-[18px] text-center text-[15px] font-medium tracking-tight text-stone-800 shadow-[0_8px_24px_-12px_rgba(120,72,40,0.25),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_14px_30px_-14px_rgba(120,72,40,0.35),inset_0_1px_0_rgba(255,255,255,0.9)] motion-safe:hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400/60 dark:border-white/10 dark:bg-white/[0.06] dark:text-stone-100 dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.1]";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer" className={glass}>
      {link.title}
    </a>
  );
}
