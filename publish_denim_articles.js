const fs = require('fs');
const path = require('path');

async function publishDenimArticles() {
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

        console.log(`[Init] Target Site: ${WP_SITE_URL}`);

        const articles = [
            {
                id: 1,
                title: "建築美學與丹寧的蛻變：2026 造型剪裁深度解析",
                htmlPath: 'd:\\artis.com\\auto-post\\denim_article_1.html',
                imagePath: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\denim_architecture_cover_1775613691089.png",
                focusKeyword: "2026 丹寧趨勢, 立體剪裁, 日本工藝",
                metaDescription: "探索 2026 年丹寧如何從勞動裝備演向建築藝術，透過 16oz 重磅丹寧與立體剪裁技術，展現都會風格的極致結構美學。"
            },
            {
                id: 2,
                title: "2026 丹寧產業白皮書：剛性布料與工藝復興趨勢",
                htmlPath: 'd:\\artis.com\\auto-post\\denim_article_2.html',
                imagePath: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\toyoda_g3_loom_detail_1775613707995.png",
                focusKeyword: "2026 丹寧產業, 剛性布料, 豐田 G3 織機",
                metaDescription: "深度解析 2026 年高端丹寧產業趨勢，探討剛性布料的復興、老式豐田 G3 織機的獨特價值與永續供應鏈變革。"
            },
            {
                id: 3,
                title: "丹寧百科全書：從布邊、染色到現代都市風格 (Cleanfit & Urbancore)",
                htmlPath: 'd:\\artis.com\\auto-post\\denim_article_3.html',
                imagePath: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\denim_selvedge_macro_1775613723811.png",
                focusKeyword: "丹寧百科, 赤耳布邊, 芯白染色, 都市機能",
                metaDescription: "完整解析高品質丹寧的技術密碼：從赤耳織法、芯白染色工藝到 Cleanfit 與 Urbancore 等現代都市風格的完美融合。"
            }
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
                console.log(`[Media] Uploaded ${fileName}, URL: ${data.source_url}`);
                return data.source_url;
            } else {
                console.error(`[Media] Failed to upload ${fileName}:`, await res.text());
                return null;
            }
        }

        for (const article of articles) {
            console.log(`[Start] Processing Article ${article.id}: ${article.title}`);
            
            // 1. Upload Main Image
            const imageUrl = await uploadImage(article.imagePath);

            // 2. Prepare Content
            let htmlContent = fs.readFileSync(article.htmlPath, 'utf-8');
            // Multiple images placeholders - using the same main image for demonstration or placeholders
            htmlContent = htmlContent.replace(/{image_url_1}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_2}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_3}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_4}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_5}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_6}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_7}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_8}/g, imageUrl || '');
            htmlContent = htmlContent.replace(/{image_url_9}/g, imageUrl || '');

            // 3. Create Draft Post
            const payload = {
                title: article.title,
                content: htmlContent,
                status: 'draft',
                meta: {
                    rank_math_title: article.title,
                    rank_math_description: article.metaDescription,
                    rank_math_focus_keyword: article.focusKeyword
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
                console.log(`[Success] Article ${article.id} Published as Draft!`);
                console.log(`ID: ${postData.id}, Preview Link: ${postData.link}?preview=true`);
            } else {
                console.error(`[Error] Failed to publish Article ${article.id}:`, await postRes.text());
            }
        }

    } catch (e) {
        console.error('Execution Error:', e);
    }
}

publishDenimArticles();
