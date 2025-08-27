import { MongoClient, ServerApiVersion } from "mongodb";

const uri = "mongodb+srv://Cluster96360:aVZYGBvgbvApFPQ7@cluster96360.zv9sz4h.mongodb.net/?retryWrites=true&w=majority";
const options = {
  serverApi: ServerApiVersion.v1,
  tls: true,
};

let client: MongoClient | null = null;

export async function getMongoClient() {
  if (!client) {
    client = new MongoClient(uri, options);
    await client.connect();
  }
  return client;
}
