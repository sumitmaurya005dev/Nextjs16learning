import mongoose from 'mongoose';
import { cache } from 'react';

// Defining the connection cache type

type MongoDBConnectionCache = {
  connection: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

// Extendig the global object to include out mongoose cache

declare global {
    var mongooseCache: MongoDBConnectionCache | undefined;
}
const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable');
}

let cache: MongoDBConnectionCache = global.mongooseCache || {
  connection: null,
  promise: null,
};  

if(!global.mongooseCache) {
    global.mongooseCache = cache;
}

async function connectToDatabase(): Promise<typeof mongoose> {
  if (cache.connection) {
    return cache.connection;
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(MONGODB_URI).then((mongoose) => {
      cache.connection = mongoose;
      return mongoose;
    });
  }

  try {
    const connection = await cache.promise;
    return connection;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}
export default connectToDatabase;