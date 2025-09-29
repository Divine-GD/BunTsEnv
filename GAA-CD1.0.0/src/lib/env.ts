import { config } from "dotenv";
import { logger } from "@logger";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  MONGODB_ATLAS_CONN_URI: z.string().min(10),
});
type Env = z.infer<typeof envSchema>;
let env: Env;

const loadEnv = async (): Promise<Env> =>{
  const result = config();
  if (result.error) {
    logger.error("Failed to load .env file", result.error);
    process.exit(1);
  }
  try {
  env = envSchema.parse(process.env);
  return env;}
  catch (error) {
    if (error instanceof z.ZodError) {
      logger.error("Invalid environment variables");
    } else {
      logger.error("Unknown error while validating environment variables", error);
    }
  process.exit(1);
}

};
env = await loadEnv();
export { env };
