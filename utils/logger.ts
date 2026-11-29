/** Tiny logger so framework logs are consistent and easy to grep in CI output. */
const stamp = () => new Date().toISOString();

export const logger = {
  info: (msg: string) => console.log(`[${stamp()}] [INFO ] ${msg}`),
  warn: (msg: string) => console.warn(`[${stamp()}] [WARN ] ${msg}`),
  error: (msg: string) => console.error(`[${stamp()}] [ERROR] ${msg}`),
};
