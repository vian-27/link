type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function Profile({ name, bio, image }: Props) {
  const initial = name.trim().charAt(0);

  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt={`${name} 프로필 사진`}
          className="h-28 w-28 rounded-full object-cover shadow-md"
        />
      ) : (
        <div
          aria-hidden
          className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-4xl font-bold text-white shadow-md"
        >
          {initial}
        </div>
      )}
      <h1 className="mt-4 text-2xl font-bold tracking-widest">{name}</h1>
      <p className="mt-1 text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}
