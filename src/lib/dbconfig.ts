import { channel } from "diagnostics_channel";
import mongoose from "mongoose";
import { buffer } from "stream/consumers";

//collecting mongodb url
const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI){
    throw new Error("Please provide correct url");
}

let cached = global.mongoose


if(!cached){
    cached = global.mongoose= {conn: null, promise: null};
}

export async function dbConnect() {
    if(cached.conn){
        return cached.conn;
    }

    if(!cached.promise){
        const opts = {
            bufferCommands : true,
            maxPoolSize: 10,
        }
        cached.promise = mongoose
        .connect(MONGODB_URI,opts)
        .then(() => mongoose.connection)
    }
    try {
        cached.conn = await cached.promise
    } catch (error) {
        throw error
    }
    return cached.conn

}