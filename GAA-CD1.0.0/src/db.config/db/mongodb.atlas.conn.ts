// MongoDB Atlas Connection User @ Kendivine Cluster0
let maxRetries = 5, retryCount = 0;
import mongoose from "mongoose";
import type { ConnectOptions } from "mongoose";
import {env} from "@lib/env";
import { logger } from "@lib/logger";
const options:ConnectOptions =  {
    dbName: "GAA-cds1",
}
export const dbMatlasConn = async () : Promise<void> => {
    while (retryCount < maxRetries) {
        try {
            await mongoose.connect(env.MONGODB_ATLAS_CONN_URI, options);
            logger.info("Successfully connected to mongodb.atlas.conn");
            return;
        }
        catch (error) {
            retryCount++;
            logger.error(`❌ MongoDB Atlas connection attempt ${retryCount} failed: ${error}`);
            if (retryCount >= maxRetries) logger.error("❌ Max retries reached. Could not connect to MongoDB Atlas.");
            else {
                const delay = Math.pow(2, retryCount) * 1000;
                logger.info(`🔄 Retrying in ${delay / 1000} seconds...`);
                await new Promise(res => setTimeout(res, delay));
            }
            continue;
        }
}
logger.error("❌ Could not connect to MongoDB Atlas after maximum retries.");
process.exit(1)
}
export default dbMatlasConn;