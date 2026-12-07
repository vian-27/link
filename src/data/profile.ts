// 이 파일만 고치면 프로필과 링크가 바뀝니다.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export const profile = {
  name: "김동욱",
  bio: "아스날을 좋아하는 김구너 | 요즘은 AI개발에 관심이 많음",
  // public/ 폴더 안의 사진 경로. 파일이 없으면 이름 첫 글자가 대신 보입니다.
  image: "/profile.webp" as string,
};

export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "https://github.com/vian-27" },
  { id: "blog", title: "펨코", url: "https://www.fmkorea.net" },
  { id: "email", title: "이메일", url: "mailto:5rigogi@hanmail.net" },
];
