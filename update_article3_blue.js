const fs = require('fs');
const path = require('path');

async function update() {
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
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
            "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_cafe_blue_white_1775542890661.png"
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

        const contentPath = 'd:\\artis.com\\auto-post\\article3_update.html';
        let htmlContent = fs.readFileSync(contentPath, 'utf-8');

        htmlContent = htmlContent.replace(/{image_prompt_1}/g, url1 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_2}/g, url2 || 'https://via.placeholder.com/800');
        htmlContent = htmlContent.replace(/{image_prompt_3}/g, url3 || 'https://via.placeholder.com/800');

        const payload = {
            content: htmlContent,
        };

        const postID = 10503;
        const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${postID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(payload)
        });

        if (postRes.status === 200) {
            console.log('Post Updated Successfully! ID:', postID);
        } else {
            const err = await postRes.text();
            console.error('Post update failed:', err);
        }
    } catch (e) {
        console.error('Error:', e);
    }
}
update();
