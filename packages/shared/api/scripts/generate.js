/* eslint-disable */
// Generates the RAWG API client from an OpenAPI/Swagger schema via swagger-typescript-api (v13).
// Run: pnpm --filter @gamedata/api generate
// Schema source: SWAGGER_URL from packages/api/.env.

const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
const { generateApi } = require('swagger-typescript-api');

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const green = (text) => `\x1b[32m${text}\x1b[0m`;
const red = (text) => `\x1b[31m${text}\x1b[0m`;

const SWAGGER_URL = process.env.SWAGGER_URL;

if (!SWAGGER_URL) {
  console.error(red('× SWAGGER_URL is not set. Create packages/api/.env (see .env.example).'));
  process.exit(1);
}

generateApi({
  fileName: 'rawg.ts',
  output: path.resolve(__dirname, '../src/generated'),
  url: SWAGGER_URL,
  httpClientType: 'fetch',
  cleanOutput: true,
  singleHttpClient: true,
  generateResponses: true,
  extractRequestParams: true,
})
  .then(() => {
    const file = path.resolve(__dirname, '../src/generated/rawg.ts');
    const patched = fs.readFileSync(file, 'utf8').replace(/\{ id, id \}/g, '{ id }');
    fs.writeFileSync(file, patched);
    console.log(green(`✔ RAWG client generated from ${SWAGGER_URL}`));
  })
  .catch((error) => {
    console.error(red('× Codegen failed:'), error);
    process.exit(1);
  });
