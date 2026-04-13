const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function finalUniquenessSync() {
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

        async function processPost(id, htmlPath, imagePaths, focusKeyword) {
            console.log(`\n--- Strictly Unique Processing Post ${id} ---`);
            
            const metaData = [
                {
                    alt_text: `[${focusKeyword}] 春季都會運動與技術氛圍`,
                    caption: `Atis Amani 春季系列，在明亮的都會陽光下展現極致輕盈。`,
                    description: `視覺維度：Urban Context。捨棄了冷峻的工業感，轉而追求春季清晨的明亮光影。藍白色系的設計不僅符合季節美學，更體現了品牌對都會生存與舒適度的雙重承諾。`
                },
                {
                    alt_text: `[${focusKeyword}] 微觀機能纖維與技術細節`,
                    caption: `微觀結構下的氣動穩定性，是實現極限機能與透氣感的關鍵。`,
                    description: `視覺維度：Material Detail。展示了最新研發的薄透生物合成纖維或氣動結構微觀樣貌。強調纖維的尺寸穩定性與光線穿透感，確保在輕薄的同時具備絕對可靠的物理防護力。`
                },
                {
                    alt_text: `[${focusKeyword}] 都會生活中的優雅應用`,
                    caption: `從專業領域到日常休閒，高端機能裝備與生活場景的無縫銜接。`,
                    description: `視覺維度：Human Connection。展示了在校園、咖啡廳或其他日常溫暖場景中的真實應用。強調模特兒與環境的和諧互動，以及服裝在日常動靜之間的自然美感，徹底告別傳統 AI 的塑膠感。`
                }
            ];

            const urls = [];
            for (let i = 0; i < 3; i++) {
                const url = await uploadMediaWithMetadata(WP_SITE_URL, authHeader, imagePaths[i], metaData[i]);
                urls.push(url || '');
            }

            let htmlContent = fs.readFileSync(htmlPath, 'utf-8');
            htmlContent = htmlContent.replace(/{image_prompt_1}/g, urls[0]);
            htmlContent = htmlContent.replace(/{image_prompt_2}/g, urls[1]);
            htmlContent = htmlContent.replace(/{image_prompt_3}/g, urls[2]);

            const payload = { content: htmlContent };
            const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json', 'Authorization': authHeader },
                body: JSON.stringify(payload)
            });

            if (postRes.status === 200) {
                console.log(`Post ${id} Updated with 100% Unique Spring Visuals!`);
            }
        }

        // --- ALL UNIQUE IMAGES (9 TOTAL) ---

        // Post 1 (DPP)
        await processPost(
            10495,
            'd:\\artis.com\\auto-post\\article1_spring.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_campus_1775543686531.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_material_1775543707246.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png"
            ],
            "數位產品護照"
        );

        // Post 2 (Bio-Synthetics)
        await processPost(
            10499,
            'd:\\artis.com\\auto-post\\article2_spring.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_context_1775542752529.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_detail_1775542768376.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_cafe_connection_1775542786872.png"
            ],
            "生物合成纖維"
        );

        // Post 3 (Aero-Structure)
        await processPost(
            10503,
            'd:\\artis.com\\auto-post\\article3_update.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_cafe_blue_white_1775542890661.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\aero_material_detail_1775542632993.png"
            ],
            "氣動結構工程"
        );

    } catch (e) {
        console.error('Final sync failed:', e);
    }
}

finalUniquenessSync();
