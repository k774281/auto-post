const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function publishGutenberg() {
    try {
        const WP_SITE_URL = 'https://pulsecos.com';
        const WP_USERNAME = 'pulsecos.com';
        const WP_APP_PASSWORD = 'iOBR jUW6 WUqK 2BBb 9jp1 HJcu';
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        const imageMetaPath = 'd:\\artis.com\\auto-post\\jewelry_image_meta_1.json';
        const imageMeta = JSON.parse(fs.readFileSync(imageMetaPath, 'utf-8'));
        
        const baseDir = 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\d56f2356-a24f-4815-8ae0-726e4d52b252';
        
        const urls = [];
        for (const meta of imageMeta) {
            const filePath = path.join(baseDir, meta.file);
            console.log(`Uploading ${meta.file}...`);
            const url = await uploadMediaWithMetadata(WP_SITE_URL, authHeader, filePath, meta);
            urls.push(url);
        }

        const htmlPath = 'd:\\artis.com\\auto-post\\jewelry_article_1.html';
        let htmlContent = fs.readFileSync(htmlPath, 'utf-8');

        // Replace placeholders with real URLs
        htmlContent = htmlContent.replace('{image_url_1}', urls[0]);
        htmlContent = htmlContent.replace('{image_url_2}', urls[1]);
        htmlContent = htmlContent.replace('{image_url_3}', urls[2]);

        const payload = {
            title: 'Wealth with Wit: The 2026 Strategic Guide to Professional Jewelry',
            content: htmlContent,
            status: 'draft',
            meta: {
                rank_math_title: 'Wealth with Wit: The 2026 Strategic Guide to Professional Jewelry',
                rank_math_description: 'Discover the Wealth with Wit trend for 2026. A strategic guide for professional women on Wearable Art, Modular Layering, and Soft Armor jewelry.',
                rank_math_focus_keyword: 'Wealth with Wit'
            }
        };

        console.log('Publishing Post to Pulse & Co...');
        const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(payload)
        });

        if (res.status === 201) {
            const data = await res.json();
            console.log('Article Published Successfully!');
            console.log('ID:', data.id);
            console.log('Link:', data.link);
        } else {
            const err = await res.text();
            console.error('Failed to publish post:', err);
        }

    } catch (e) {
        console.error('Execution Error:', e);
    }
}

publishGutenberg();
