const fs = require('fs');
const path = require('path');

async function publishToPulse() {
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

        // SITE URL for Pulse & Co
        const WP_SITE_URL = 'https://pulsecos.com'; 
        const WP_USERNAME = 'pulsecos.com';
        const WP_APP_PASSWORD = 'iOBR jUW6 WUqK 2BBb 9jp1 HJcu';
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        console.log('Using Site:', WP_SITE_URL);
        console.log('Username:', WP_USERNAME);

        const articles = [
            {
                html: 'd:\\artis.com\\auto-post\\jewelry_trend_1.html',
                json: 'd:\\artis.com\\auto-post\\jewelry_trend_1.json'
            },
            {
                html: 'd:\\artis.com\\auto-post\\jewelry_trend_2.html',
                json: 'd:\\artis.com\\auto-post\\jewelry_trend_2.json'
            },
            {
                html: 'd:\\artis.com\\auto-post\\jewelry_trend_3.html',
                json: 'd:\\artis.com\\auto-post\\jewelry_trend_3.json'
            }
        ];

        for (const art of articles) {
            const json = JSON.parse(fs.readFileSync(art.json, 'utf-8'));
            let html = fs.readFileSync(art.html, 'utf-8');

            // Use placeholders for now due to quota
            html = html.replace(/{image_prompt_1}/g, 'https://via.placeholder.com/1200x800?text=Jewelry+Trend+Visual+1');
            html = html.replace(/{image_prompt_2}/g, 'https://via.placeholder.com/1200x800?text=Jewelry+Trend+Visual+2');
            html = html.replace(/{image_prompt_3}/g, 'https://via.placeholder.com/1200x800?text=Jewelry+Trend+Visual+3');

            const payload = {
                title: json.meta_title,
                content: html,
                status: 'draft',
                meta: {
                    rank_math_title: json.meta_title,
                    rank_math_description: json.meta_description,
                    rank_math_focus_keyword: json.focus_keyword
                }
            };

            console.log(`Publishing: ${json.meta_title}...`);
            const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': authHeader
                },
                body: JSON.stringify(payload)
            });

            if (postRes.status === 201) {
                const data = await postRes.json();
                console.log(`Success! ID: ${data.id}`);
                console.log(`Link: ${data.link}`);
            } else {
                console.error(`Failed: ${postRes.status}`, await postRes.text());
            }
        }

    } catch (e) {
        console.error('Error:', e);
    }
}

publishToPulse();
