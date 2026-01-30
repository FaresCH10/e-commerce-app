import { Db, MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI as string;

let client: MongoClient;

export async function connectDB() {
    try {
        client = new MongoClient(uri);
        await client.connect()
        const db: Db = client.db("ecommerce");
        console.log("Database connected")
        return db;
    } catch (error) {
        console.log("connection failed", error)
    }
}