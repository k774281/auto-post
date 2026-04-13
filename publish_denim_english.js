const fs = require('fs');

async function publishDenimEnglish() {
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

        const articles = [
            {
                id: 1,
                title: "Architectural Denim: The 2026 Sculptural Tailoring Revolution",
                htmlPath: 'denim_article_eng_1.html',
                focusKeyword: "Architectural Denim",
                metaDescription: "Explore the evolution of denim from workwear to architectural art in 2026. Discover how 16oz raw denim and 3D tailoring define the new urban silhouette."
            },
            {
                id: 2,
                title: "2026 Denim Industry White Paper: The Return to Artisanal Rigidity",
                htmlPath: 'denim_article_eng_2.html',
                focusKeyword: "2026 Denim Industry",
                metaDescription: "A deep dive into the 2026 high-end denim industry trends, exploring the revival of rigid fabrics and the unique value of vintage Toyoda G3 looms."
            },
            {
                id: 3,
                title: "The Denim Encyclopedia: From Selvedge and Dyeing to Modern Urban Cores",
                htmlPath: 'denim_article_eng_3.html',
                focusKeyword: "Denim Encyclopedia",
                metaDescription: "Master the technical DNA of high-quality denim. From the history of red selvedge and the Core-White dyeing process to styling Cleanfit and Urbancore."
            }
        ];

        for (const article of articles) {
            console.log(`[Start] Publishing Article ${article.id}...`);
            const htmlContent = fs.readFileSync(article.htmlPath, 'utf-8');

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
                console.log(`[Success] Article ${article.id} Published as Draft! ID: ${data.id}`);
            } else {
                console.error(`[Error] Failed to publish ${article.id}:`, await res.text());
            }
        }

    } catch (e) {
        console.error('Publish Error:', e);
    }
}

publishDenimEnglish();
