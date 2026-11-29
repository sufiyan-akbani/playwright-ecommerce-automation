import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const environments: Record<string, { baseURL: string }> = {
  prod: { baseURL: process.env.BASE_URL ?? 'https://automationexercise.com' },
};

const envName = process.env.TEST_ENV ?? 'prod';
if (!environments[envName]) {
  throw new Error(`Unknown TEST_ENV "${envName}". Valid: ${Object.keys(environments).join(', ')}`);
}

export const ENV = {
  name: envName,
  baseURL: process.env.BASE_URL ?? environments[envName].baseURL,
  blockAds: process.env.BLOCK_ADS !== 'false',
};
