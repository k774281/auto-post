const fs = require('fs');

async function updateTrial() {
    try {
        const envPath = 'd:\\artis.com\\auto-post\\.env';
        const envContent = fs.readFileSync(envPath, 'utf-8');
        const envVars = {};
        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
                const [key, ...vals] = trimmed.split('=');
                envVars[key] = vals.join('=').trim();
            }
        });

        const WP_SITE_URL = envVars.WP_SITE_URL || 'https://art-science.shop/';
        const { WP_USERNAME, WP_APP_PASSWORD } = envVars;
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        const html = fs.readFileSync('trial_2031_golden.html', 'utf-8');

        // Target: 2031 (Specified by user)
        const targetId = 2031; 
        console.log(`[Start] Updating Post ${targetId} with Golden Template...`);

        const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${targetId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify({
                content: html
            })
        });

        if (res.status === 200) {
            const data = await res.json();
            console.log(`[Success] Post ${targetId} Updated with Golden Template!`);
        } else {
            console.error(`[Error] Failed to update post:`, await res.text());
        }

    } catch (e) {
        console.error('Update Error:', e);
    }
}

updateTrial();
