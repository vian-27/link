// MongoDB Atlas 연결 확인용: npm run db:check
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("❌ .env.local 에 MONGODB_URI 가 없습니다.");
  process.exit(1);
}

const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
try {
  await client.connect();
  await client.db("admin").command({ ping: 1 });
  console.log("✅ MongoDB Atlas 연결 성공!");
} catch (e) {
  console.error("❌ 연결 실패:", e.message);
  if (/auth/i.test(e.message)) console.error("→ 사용자 이름/비밀번호를 확인하세요 (Database Access).");
  if (/timed out|ENOTFOUND|Server selection/i.test(e.message))
    console.error("→ Network Access 에 지금 IP(또는 0.0.0.0/0)가 등록됐는지 확인하세요.");
  process.exitCode = 1;
} finally {
  await client.close();
}
