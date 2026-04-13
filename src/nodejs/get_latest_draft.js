import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '..', '..', '.env');
const envContent = fs.readFileSync(envPath, 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.*?)\s*$/);
    if (match) {
        env[match[1]] = match[2];
    }
});

const WP_SITE_URL = env.WP_SITE_URL;
const WP_USERNAME = env.WP_USERNAME;
const WP_APP_PASSWORD = env.WP_APP_PASSWORD;

const auth = Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64');
const authHeader = `Basic ${auth}`;

async function main() {
    try {
        const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts?status=draft&per_page=1`, {
            headers: {
                'Authorization': authHeader
            }
        });
        const data = await res.json();
        if (data && data.length > 0) {
            console.log(`LATEST_DRAFT_URL: ${data[0].link}&preview=true`);
        }
    } catch (e) {
        console.error(e);
    }
}
main();
