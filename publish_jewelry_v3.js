const fs = require('fs');
const path = require('path');

async function finalPublishV3() {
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

        const WP_SITE_URL = 'https://pulsecos.com';
        const WP_USERNAME = 'pulsecos.com';
        const WP_APP_PASSWORD = 'dB1h 0w32 I4OT z3EL VMQM G4gF'; // Using the latest provided password
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        console.log('Using Site:', WP_SITE_URL);

        // Media URLs (ID 2440, 2441, 2442 already exist)
        const mediaUrls = [
            'https://pulsecos.com/wp-content/uploads/2026/04/jewelry_architectural_earrings_macro_1775643100939.png',
            'https://pulsecos.com/wp-content/uploads/2026/04/jewelry_layering_logic_123_1775643118445.png',
            'https://pulsecos.com/wp-content/uploads/2026/04/jewelry_fluid_cuff_soft_armor_1775643138450.png'
        ];

        const htmlPath = 'd:\\artis.com\\auto-post\\jewelry_article_1_v3.html';
        let htmlContent = fs.readFileSync(htmlPath, 'utf-8');

        // Replace placeholders
        htmlContent = htmlContent.replace('{image_url_1}', mediaUrls[0]);
        htmlContent = htmlContent.replace('{image_url_2}', mediaUrls[1]);
        htmlContent = htmlContent.replace('{image_url_3}', mediaUrls[2]);

        const payload = {
            title: 'Wealth with Wit: The 2026 Strategic Guide to Professional Jewelry',
            content: htmlContent,
            status: 'draft',
            meta: {
                rank_math_title: 'Wealth with Wit: 2026 Professional Women’s Jewelry Trend Guide',
                rank_math_description: 'Master the Wealth with Wit trend for 2026. A deep dive into Wearable Art, the 1-2-3 Layering formula, and Fluid Metal Soft Armor for modern professionals.',
                rank_math_focus_keyword: 'Wealth with Wit'
            }
        };

        const postId = 2443;
        console.log(`Final update for Post ${postId}...`);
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
            console.log('Article Refined and Published (V3)!');
            console.log('Link:', data.link);
        } else {
            console.error('Update failed:', await res.text());
        }

    } catch (e) {
        console.error('Error:', e);
    }
}

finalPublishV3();
