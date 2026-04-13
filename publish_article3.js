const fs = require('fs');
const path = require('path');

async function publish() {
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

        const WP_SITE_URL = envVars.WP_SITE_URL || 'https://www.atisamani.com';
        const { WP_USERNAME, WP_APP_PASSWORD } = envVars;
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        const images = [
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\aero_urban_context_1775542617151.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\aero_material_detail_1775542632993.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\aero_human_connection_1775542645734.png"
        ];

        async function uploadImage(filePath) {
            if (!fs.existsSync(filePath)) {
                console.error('File not found:', filePath);
                return null;
            }
            const fileName = path.basename(filePath);
            const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/media`, {
                method: 'POST',
                headers: {
                    'Content-Disposition': `attachment; filename="${fileName}"`,
                    'Content-Type': 'image/png',
                    'Authorization': authHeader
                },
                body: fs.readFileSync(filePath)
            });

            if (res.status === 201) {
                const data = await res.json();
                return data.source_url;
            } else {
                return null;
            }
        }

        const url1 = await uploadImage(images[0]);
        const url2 = await uploadImage(images[1]);
        const url3 = await uploadImage(images[2]);

        const contentPath = 'd:\\artis.com\\auto-post\\article3.html';
        let htmlContent = fs.readFileSync(contentPath, 'utf-8');

        htmlContent = htmlContent.replace(/{image_prompt_1}/g, url1 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_2}/g, url2 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_3}/g, url3 || 'https://via.placeholder.com/800');

        const focusKeyword = "氣動結構工程";
        const seoTitle = "氣動結構工程 vs. 感應數據：解碼 2026 頂級機能服飾的演化路線";
        const metaDescription = "深入探討當前兩大機能進化方向：超越 Nike Aero-FIT 的感應數據，Atis Amani 如何以氣動結構工程確保服裝在劇度運動中的絕對穩定與可靠。";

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
            console.log('ID:', postData.id, 'Preview Link:', `${postData.link}?preview=true`);
        }
    } catch (e) {
        console.error('Error:', e);
    }
}
publish();
