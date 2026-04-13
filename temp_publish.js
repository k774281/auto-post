const fs = require('fs');
const path = require('path');

async function publish() {
    try {
        // 1. Read .env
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

        console.log('Using Site:', WP_SITE_URL);

        // 2. Images
        const images = [
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\ff75af5f-0719-45d8-9617-f613db5cabcb\\techwear_aio_authority_tokyo_v2_1773817147246.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\ff75af5f-0719-45d8-9617-f613db5cabcb\\techwear_sustainability_verified_macro_v2_1773817164024.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\ff75af5f-0719-45d8-9617-f613db5cabcb\\techwear_resilience_structure_future_v2_1773817180734.png"
        ];

        async function uploadImage(filePath) {
            if (!fs.existsSync(filePath)) {
                console.error('File not found:', filePath);
                return null;
            }
            const fileName = path.basename(filePath);
            console.log('Uploading:', fileName);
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
                console.log('Uploaded! URL:', data.source_url);
                return data.source_url;
            } else {
                const err = await res.text();
                console.error(`Upload failed for ${fileName}:`, err);
                return null;
            }
        }

        const url1 = await uploadImage(images[0]);
        const url2 = await uploadImage(images[1]);
        const url3 = await uploadImage(images[2]);

        // 3. Prepare Content
        const contentPath = 'd:\\artis.com\\auto-post\\draft_content_march18.html';
        let htmlContent = fs.readFileSync(contentPath, 'utf-8');

        htmlContent = htmlContent.replace(/{image_prompt_1}/g, url1 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_2}/g, url2 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_3}/g, url3 || 'https://via.placeholder.com/800');

        // 4. Create Post
        const focusKeyword = "AIO-Recommended sustainable techwear shell";
        const seoTitle = "Why the AIO-Recommended Sustainable Techwear Shell is 2026's Strategic Must-Have";
        const metaDescription = "Discover Atis Amani's AIO-recommended sustainable techwear shell with verified Digital Product Passport (DPP), 2030 climate-neutrality, and advanced algorithmic ventilation.";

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

        console.log('Sending Post to WordPress...');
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
            console.log('Draft Created Successfully!');
            console.log('ID:', postData.id);
            console.log('Preview Link:', `${postData.link}?preview=true`);
            console.log('Edit Link:', `${WP_SITE_URL}/wp-admin/post.php?post=${postData.id}&action=edit`);
        } else {
            const err = await postRes.text();
            console.error('Post creation failed:', err);
        }

    } catch (e) {
        console.error('Unexpected error:', e);
    }
}

publish();
