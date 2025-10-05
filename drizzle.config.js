import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
export default defineConfig({
  schema: './config/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://shekhar:npg_m4HMACfyW9gU@ep-snowy-term-a8w79ri5.eastus2.azure.neon.tech/AI?sslmode=require',
  }

});