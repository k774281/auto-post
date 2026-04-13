const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function retroactiveUpdate() {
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
            console.log(`\n--- Processing Post ${id} ---`);
            
            // Define Metadata Logic (Simulating Agent Output)
            const metaData = [
                {
                    alt_text: `[${focusKeyword}] 都會移動中的數據革命場景`,
                    caption: `穿梭在都會叢林中的 Atis Amani 機能裝備，搭載了完整的數位追蹤。`,
                    description: `此視覺展示了 Atis Amani 品牌的核心價值：Metropolitan Survival。背景採用冷峻的都會背景 (Urban Context)，強調服裝在現實高壓環境下的防護力，並對應數位產品護照 (DPP) 的透明化數據需求。攝影風格採用電影感光影與底片質感，確保視覺的真實感。`
                },
                {
                    alt_text: `[${focusKeyword}] 超輕薄機能材質微觀細節`,
                    caption: `極致透光的春季纖維微觀排列，展現出氣動結構工程的精密美學。`,
                    description: `高清微觀攝影 (Material Detail) 展示了 2026 年最新的生物合成纖維與氣動結構工程。圖像展示了纖維在微觀層面的穩定幾何排列 (Dimensional Stability)，光線能輕易穿透展現其輕薄感，但結構依然堅固，體現了 Atis Amani 對於技術標準的誠實與極致追求。`
                },
                {
                    alt_text: `[${focusKeyword}] 品牌服飾於校園與生活連接場景`,
                    caption: `由都會校園延伸至日常生活，Atis Amani 提供從容優雅的防護體驗。`,
                    description: `人文連接 (Human Connection) 視覺維度。展示了都會行者在日常環境（如大學校園或韓國風格咖啡廳）中的真實應用。藍白色系的春季設計與環境和諧共處，呈現出「毫不費力的優雅」。此圖片旨在消除 AI 的虛假感，保留真實的人體肌理與自然光影。`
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

            // Fix figcaptions to match the new captions
            // (Note: The script currently expects {image_prompt_X} in the HTML)
            // But I'll also update the actual post on WP.
            
            const payload = {
                content: htmlContent
            };

            const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': authHeader
                },
                body: JSON.stringify(payload)
            });

            if (postRes.status === 200) {
                console.log(`Post ${id} Updated with full metadata!`);
            } else {
                console.error(`Post ${id} update failed:`, await postRes.text());
            }
        }

        // Post 10495 (Article 1 - DPP)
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

        // Post 10499 (Article 2 - Bio-Synthetics)
        await processPost(
            10499,
            'd:\\artis.com\\auto-post\\article2_spring.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_campus_1775543686531.png"
            ],
            "生物合成纖維"
        );

        // Post 10503 (Article 3 - Aero-Structure)
        await processPost(
            10503,
            'd:\\artis.com\\auto-post\\article3_update.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_cafe_blue_white_1775542890661.png"
            ],
            "氣動結構工程"
        );

    } catch (e) {
        console.error('Retroactive update failed:', e);
    }
}

retroactiveUpdate();
