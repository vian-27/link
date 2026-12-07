import { getDb } from "@/lib/mongodb";

// 링크별 클릭 수 { github: 3, ... }. DB 연결에 실패하면 null.
export async function getClickCounts(): Promise<Record<string, number> | null> {
  try {
    const db = await getDb();
    const docs = await db.collection<{ _id: string; count: number }>("clicks").find().toArray();
    return Object.fromEntries(docs.map((d) => [d._id, d.count]));
  } catch (e) {
    console.error("클릭 수를 불러오지 못했습니다:", e);
    return null;
  }
}
