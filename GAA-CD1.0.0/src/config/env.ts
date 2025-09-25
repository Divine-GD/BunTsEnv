import "dotenv/config";
import { logger } from "../lib/logger";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
});
type Env = z.infer<typeof envSchema>;

let env: Env;
try {
  env = envSchema.parse(process.env);
}
catch (error) {
  if (error instanceof z.ZodError) {
    logger.error("❌ Invalid environment variables", error.issues.map(i => i.message).join(", "));
  } else {
    logger.error("❌ Unknown error while validating environment variables", error);
  }
  process.exit(1);
}

export { env };
