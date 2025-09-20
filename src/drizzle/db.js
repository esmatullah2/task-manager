import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
export const db = drizzle(
  "postgresql://neondb_owner:npg_mZX8W7UcjHIC@ep-mute-dream-a1wb89yp-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
  {
    schema: schema,
  }
);
