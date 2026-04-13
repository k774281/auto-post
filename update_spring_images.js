const fs = require('fs');
const path = require('path');

async function updateSpring() {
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

        async function updatePost(id, htmlPath, imagePaths) {
            console.log(`Updating post ${id}...`);
            const url1 = await uploadImage(imagePaths[0]);
            const url2 = await uploadImage(imagePaths[1]);
            const url3 = await uploadImage(imagePaths[2]);

            let htmlContent = fs.readFileSync(htmlPath, 'utf-8');
            htmlContent = htmlContent.replace(/{image_prompt_1}/g, url1 || '');
            htmlContent = htmlContent.replace(/{image_prompt_2}/g, url2 || '');
            htmlContent = htmlContent.replace(/{image_prompt_3}/g, url3 || '');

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
                console.log(`Post ${id} Updated Successfully with Spring Images!`);
            } else {
                console.error(`Post ${id} update failed:`, await postRes.text());
            }
        }

        // Post 10495 (Article 1)
        await updatePost(
            10495,
            'd:\\artis.com\\auto-post\\article1_spring.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_campus_1775543686531.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_material_1775543707246.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png"
            ]
        );

        // Post 10499 (Article 2)
        await updatePost(
            10499,
            'd:\\artis.com\\auto-post\\article2_spring.html',
            [
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_urban_blue_white_1775542855127.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\spring_material_blue_white_1775542873722.png",
                "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\2ae7f053-7c38-449b-8553-6af402cef6ec\\dpp_spring_campus_1775543686531.png"
            ]
        );

    } catch (e) {
        console.error('Error:', e);
    }
}
updateSpring();
