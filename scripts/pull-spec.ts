const url = process.env.OPENAPI_SPEC_URL;
if (!url) {
  console.error('OPENAPI_SPEC_URL is not set in .env');
  process.exit(1);
}

const response = await fetch(url);
if (!response.ok) {
  console.error(`Download failed: ${response.status} ${response.statusText}`);
  process.exit(1);
}

await Bun.write('api/openapi.json', await response.text());
console.log(`Spec saved to api/openapi.json from ${url}`);
