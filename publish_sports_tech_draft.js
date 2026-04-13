const fs = require('fs');
const path = require('path');

async function publishDraft() {
    try {
        const envPath = 'd:\\artis.com\\auto-post\\.env.bak';
        const envContent = fs.readFileSync(envPath, 'utf-8');
        const envVars = {};
        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
                const [key, ...vals] = trimmed.split('=');
                envVars[key] = vals.join('=').trim();
            }
        });

        const WP_SITE_URL = envVars.WP_SITE_URL || 'https://www.atisamani.com';
        const { WP_USERNAME, WP_APP_PASSWORD } = envVars;
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        const htmlContent = fs.readFileSync('final_sports_tech.html', 'utf-8');

        // We omit image upload for this script as requested (quota exceeded for full generation, using template default/placeholder).

        const seoTitle = "2026 運動科技報告：智慧生態系與精準健管的未來發展";
        const metaDescription = "從追蹤步數到「預防性決策」，探索 Atis Amani 智慧生態系如何透過器械式皮拉提斯結合生物感測機能服飾，全面重新定義精準健康管理。";
        const focusKeyword = "智慧運動生態系";

        const payload = {
            title: seoTitle,
            content: htmlContent,
            status: 'draft',
            meta: {
                rank_math_title: seoTitle,
                rank_math_description: metaDescription,
                rank_math_focus_keyword: focusKeyword
            }
        };

        console.log(`[Deploy] Uploading Draft to ${WP_SITE_URL}`);
        const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(payload)
        });

        if (postRes.status === 201) {
            const postData = await postRes.json();
            console.log('✅ Draft Created Successfully!');
            console.log('ID:', postData.id);
            console.log('Preview Link:', `${postData.link}?preview=true`);
            console.log('Edit Link:', `${WP_SITE_URL}/wp-admin/post.php?post=${postData.id}&action=edit`);
        } else {
            console.error('❌ Post creation failed:', await postRes.text());
        }

    } catch (e) {
        console.error('❌ Unexpected error:', e);
    }
}

publishDraft();
