import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const ENV = {
  baseURL: process.env.BASE_URL ?? 'https://automationexercise.com',
  blockAds: process.env.BLOCK_ADS !== 'false',
};
