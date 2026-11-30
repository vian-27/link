// 이 파일만 고치면 프로필과 링크가 바뀝니다.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김 동 욱",
  bio: "신나는 초보 코더",
  // public/ 폴더 안의 사진 경로. 파일이 없으면 이름 첫 글자가 대신 보입니다.
  image: "/profile.webp" as string,
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://example.com" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
];
