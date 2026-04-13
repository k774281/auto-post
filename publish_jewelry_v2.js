const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function publishGutenbergV2() {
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

        const WP_SITE_URL = envVars.PULSE_SITE_URL || 'https://pulsecos.com';
        const WP_USERNAME = envVars.PULSE_USERNAME || 'pulsecos.com';
        const WP_APP_PASSWORD = envVars.PULSE_APP_PASSWORD;
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        console.log('Using Site:', WP_SITE_URL);
        console.log('Username:', WP_USERNAME);

        // We already have the media IDs from the previous turn (2440, 2441, 2442)
        // and their URLs. I will fetch them again to ensure we have the correct direct links.
        const mediaIds = [2440, 2441, 2442];
        const urls = [];
        for (const id of mediaIds) {
            const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/media/${id}`, {
                headers: { 'Authorization': authHeader }
            });
            const data = await res.json();
            urls.push(data.source_url || '');
        }

        const htmlPath = 'd:\\artis.com\\auto-post\\jewelry_article_1_v2.html';
        let htmlContent = fs.readFileSync(htmlPath, 'utf-8');

        // Replace placeholders
        htmlContent = htmlContent.replace('{image_url_1}', urls[0]);
        htmlContent = htmlContent.replace('{image_url_2}', urls[1]);
        htmlContent = htmlContent.replace('{image_url_3}', urls[2]);

        const payload = {
            title: 'Wealth with Wit: The 2026 Strategic Guide to Professional Jewelry',
            content: htmlContent,
            status: 'draft',
            meta: {
                rank_math_title: 'Wealth with Wit: 2026 Professional Women’s Jewelry Trend Analysis',
                rank_math_description: 'Explore the Wealth with Wit trend for 2026. Discover how precision elegance, modular layering, and fluid metal architecture are redefining professional jewelry.',
                rank_math_focus_keyword: 'Wealth with Wit'
            }
        };

        // Update the existing post 2443 or create new if not exists
        const postId = 2443; 
        console.log(`Updating Post ${postId} to Pulse & Co...`);
        const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${postId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(payload)
        });

        if (res.status === 200) {
            const data = await res.json();
            console.log('Article Updated Successfully (V2)!');
            console.log('ID:', data.id);
            console.log('Link:', data.link);
        } else {
            const err = await res.text();
            console.error('Failed to update post:', err);
        }

    } catch (e) {
        console.error('Execution Error:', e);
    }
}

publishGutenbergV2();
