type Props = {
  name: string;
  bio: string;
  image?: string;
};

// 사진 둘레의 얇은 흰 테두리 + 아래로 떨어지는 따뜻한 그림자로 살짝 떠 보이게 합니다.
const avatarFrame =
  "rounded-full p-1 bg-gradient-to-b from-white/90 to-white/40 shadow-[0_18px_40px_-12px_rgba(120,72,40,0.45),0_4px_10px_-2px_rgba(120,72,40,0.15)] dark:from-white/25 dark:to-white/5 dark:shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)]";

export default function Profile({ name, bio, image }: Props) {
  const initial = name.trim().charAt(0);

  return (
    <section className="flex flex-col items-center text-center">
      <div className={avatarFrame}>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={`${name} 프로필 사진`}
            className="h-28 w-28 rounded-full object-cover shadow-[inset_0_0_0_1px_rgba(0,0,0,0.04)] sm:h-32 sm:w-32"
          />
        ) : (
          <div
            aria-hidden
            className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-orange-200 to-rose-300 text-4xl font-semibold text-white sm:h-32 sm:w-32"
          >
            {initial}
          </div>
        )}
      </div>
      <h1 className="mt-6 text-[26px] font-semibold tracking-tight text-stone-900 dark:text-stone-50">
        {name}
      </h1>
      <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-stone-600 [word-break:keep-all] dark:text-stone-400">
        {/* "A | B" 형태의 소개는 줄을 나눠 보여줘서 모바일에서 어색하게 끊기지 않게 합니다. */}
        {bio.split(/\s*\|\s*/).map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
    </section>
  );
}
