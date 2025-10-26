import mongoose from "mongoose";

const MONGODB_URI = "mongodb+srv://abhinaywow:abhinaywow@cluster0.u2ydu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

type Cached = {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
};

declare global {
    // eslint-disable-next-line no-var
    var _mongooseGlobal: Cached | undefined;
}

const cached: Cached = global._mongooseGlobal ?? { conn: null, promise: null };
if (!global._mongooseGlobal) global._mongooseGlobal = cached;

export default async function connect() {
    if (!MONGODB_URI) {
        throw new Error("Please define the MONGODB_URI environment variable inside .env.local");
    }

    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        mongoose.set("strictQuery", false);
        cached.promise = mongoose.connect(MONGODB_URI).then((m) => m);
    }

    cached.conn = await cached.promise;
    return cached.conn;
}
