import { MongoClient } from "mongodb";

// MongoDB Atlas 연결. 주소는 .env.local 의 MONGODB_URI 에서 읽습니다.
// 개발 중에는 코드가 바뀔 때마다 모듈이 다시 로드되므로,
// 연결을 global 에 보관해 매번 새 연결이 쌓이지 않게 합니다.

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local 을 확인하세요.");
  }
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getDb() {
  const client = await getMongoClient();
  return client.db(process.env.MONGODB_DB ?? "linknamu");
}
