import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import fs from "node:fs";
import path from "node:path";

// 접속할 때마다 최신 클릭 수를 읽어옵니다.
export const dynamic = "force-dynamic";

export default async function Home() {
  const counts = await getClickCounts();

  // public/ 에 실제 파일이 있을 때만 사진을 쓰고, 없으면 첫 글자 아바타로 대체
  const image =
    profile.image && fs.existsSync(path.join(process.cwd(), "public", profile.image))
      ? profile.image
      : undefined;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center px-7 pb-20 pt-8 sm:px-8 sm:pt-12">
      <div className="flex w-full justify-end">
        <ThemeToggle />
      </div>

      <div className="mt-6 w-full sm:mt-10">
        <Profile name={profile.name} bio={profile.bio} image={image} />
      </div>

      <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard link={link} initialCount={counts ? (counts[link.id] ?? 0) : undefined} />
          </li>
        ))}
      </ul>
    </main>
  );
}
