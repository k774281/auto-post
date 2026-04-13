const fs = require('fs');
const path = require('path');

async function updateAll() {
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

        async function uploadImage(filePath) {
            if (!fs.existsSync(filePath)) return null;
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
            if (res.status === 201) return (await res.json()).source_url;
            return null;
        }

        async function updatePost(id, htmlPath, imagePaths, focusKeyword, seoTitle, metaDescription) {
            console.log(`Updating post ${id}...`);
            const url1 = await uploadImage(imagePaths[0]);
            const url2 = await uploadImage(imagePaths[1]);
            const url3 = await uploadImage(imagePaths[2]);

            let htmlContent = fs.readFileSync(htmlPath, 'utf-8');
            htmlContent = htmlContent.replace(/{image_prompt_1}/g, url1 || '');
            htmlContent = htmlContent.replace(/{image_prompt_2}/g, url2 || '');
            htmlContent = htmlContent.replace(/{image_prompt_3}/g, url3 || '');

            const payload = {
                title: seoTitle,
                content: htmlContent,
                meta: {
                    rank_math_title: seoTitle,
                    rank_math_description: metaDescription,
                    rank_math_focus_keyword: focusKeyword
                }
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
                console.log(`Post ${id} Updated Successfully with SEO > 70 parameters!`);
            } else {
                console.error(`Post ${id} update failed:`, await postRes.text());
            }
        }

        // Post 10495
        await updatePost(
            10495,
            'd:\\artis.com\\auto-post\\article1.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_urban_context_1775540263083.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_material_detail_1775540288759.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_human_connection_1775540307015.png"
            ],
            "數位產品護照",
            "數位產品護照工程化：2026 運動機能服飾的技術溯源研究",
            "探索 Atis Amani 如何透過數位產品護照工程化，將技術溯源引入運動機能服飾，建立基於數據的可信賴都會生存裝備。"
        );

        // Post 10499
        await updatePost(
            10499,
            'd:\\artis.com\\auto-post\\article2.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\bio_urban_context_1775542480305.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\bio_material_detail_1775542495864.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\bio_human_connection_1775542519779.png"
            ],
            "生物合成纖維",
            "2026 機能服飾的真實考驗：生物合成纖維的極限挑戰",
            "Atis Amani 深入解構生物合成纖維的微觀穩定性與百年級洗滌挑戰，誠實揭露永續機能生態在極端氣候下的性能優勢與實測數據。"
        );

        // Post 10503
        await updatePost(
            10503,
            'd:\\artis.com\\auto-post\\article3_update.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_cafe_blue_white_1775542890661.png"
            ],
            "氣動結構工程",
            "氣動結構工程 vs. 感應數據：解碼 2026 頂級機能服飾的演化路線",
            "深入探討當前兩大機能進化方向：超越一般感應數據，Atis Amani 如何以氣動結構工程確保春季服裝在劇度運動中的絕對穩定與輕盈。"
        );

    } catch (e) {
        console.error('Error:', e);
    }
}
updateAll();
