import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Simple dotenv parse
const envPath = path.join(__dirname, '..', '..', '.env');
const envContent = fs.readFileSync(envPath, 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.*?)\s*$/);
    if (match) {
        env[match[1]] = match[2];
    }
});

const WP_SITE_URL = env.WP_SITE_URL;
const WP_USERNAME = env.WP_USERNAME;
const WP_APP_PASSWORD = env.WP_APP_PASSWORD;

if (!WP_SITE_URL || !WP_USERNAME || !WP_APP_PASSWORD) {
    console.error("Missing credentials in .env");
    process.exit(1);
}

const auth = Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64');
const authHeader = `Basic ${auth}`;

async function uploadImageToWP(filepath, filename) {
    console.log(`Uploading ${filepath}...`);
    const buffer = fs.readFileSync(filepath);
    const response = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/media`, {
        method: 'POST',
        headers: {
            'Content-Disposition': `attachment; filename="${filename}"`,
            'Content-Type': 'image/png',
            'Authorization': authHeader
        },
        body: buffer
    });
    
    if (!response.ok) {
        const txt = await response.text();
        throw new Error(`Upload failed: ${response.status} ${response.statusText} - ${txt}`);
    }
    
    const data = await response.json();
    console.log(`Uploaded! ID: ${data.id}, URL: ${data.source_url}`);
    return data.source_url;
}

const images = [
    String.raw`C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\techwear_runway_1773384173885.png`,
    String.raw`C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\fabric_texture_macro_1773384198523.png`,
    String.raw`C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\dynamic_techwear_1773384220657.png`
];

async function main() {
    try {
        console.log("Uploading Images...");
        const img1_url = await uploadImageToWP(images[0], "techwear_runway_2026.png");
        const img2_url = await uploadImageToWP(images[1], "fabric_texture_macro.png");
        const img3_url = await uploadImageToWP(images[2], "dynamic_techwear.png");

        const focus_keyword = "Sustainable Techwear Jacket";
        const seo_title = "The Sustainable Techwear Jacket Revolution on the 2026 Runways";
        const meta_description = "Explore why the sustainable techwear jacket is dominating 2026 fashion trends, from high-end runways to Atis Amani's cutting-edge urban wardrobe collections.";

        const html_content = `
<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Redefining Function: The Dawn of the Sustainable Techwear Jacket</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The <strong>${focus_keyword}</strong> is no longer just a niche subculture phenomenon; it has officially taken over the 2026 fashion runways. With prominent luxury houses and legendary designers leaning heavily into utilitarian designs, as recently reported by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and <a href="https://businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, the paradigm of modern dress has completely shifted. From Stone Island's custom tailored techwear pieces to the avant-garde functionality on display during the FW26 collections, the industry has universally declared that sustainability and high performance are intrinsically linked. This isn't just a trend—it's an evolution of urban mobility.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"align":"center","sizeSlug":"large"} -->
<figure class="wp-block-image aligncenter size-large"><img src="${img1_url}" alt="${focus_keyword} on runway"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Why the ${focus_keyword} is 2026's Must-Have</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>As city-dwellers increasingly demand clothing that can seamlessly transition from harsh weather commutes to sophisticated evening settings, the tailored approach to techwear solves a critical pain point. Gone are the days of stiff, unyielding outerwear. The new generation of the ${focus_keyword} merges earth-conscious materials with an undeniably sleek silhouette. By incorporating advanced waterproofing and breathable membranes derived from recycled textiles, modern designers are proving that you don't have to sacrifice our planet to achieve peak performance. You can discover how these concepts translate to accessible streetwear when you <a href="https://www.atisamani.com/shop/">Shop the Visionary Collection</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">Atis Amani: Engineering the Perfect Urban Techwear Jacket</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Atis Amani has always been at the forefront of this intersection. While the runways propose the future, we deliver it directly to your wardrobe. Our devotion to functional athleisure means that every seam, pocket, and zipper is calculated to enhance your daily life. The fabric choice is paramount. We engineer our garments with a meticulous matte finish that doesn't scream 'outdoor gear', but rather whispers 'sophisticated urbanite'.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"align":"center","sizeSlug":"large"} -->
<figure class="wp-block-image aligncenter size-large"><img src="${img2_url}" alt="Close up texture of the ${focus_keyword}"/><figcaption class="wp-element-caption">The real-world application of sustainable, high-performance textiles.</figcaption></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>But a <strong>${focus_keyword}</strong> requires more than just good fabric; it requires innovative construction. Traditional outerwear often feels bulky or restrictive. Atis Amani's revolutionary 360-degree stretch capability and seamless integration solve these age-old problems. Whether you're navigating a crowded subway or caught in an unexpected downpour, our garments move with you naturally, providing unparalleled comfort and unwavering protection.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"align":"center","sizeSlug":"large"} -->
<figure class="wp-block-image aligncenter size-large"><img src="${img3_url}" alt="Model walking in Atis Amani ${focus_keyword}"/><figcaption class="wp-element-caption">Experience the flawless blend of comfort and avant-garde aesthetics on the urban streets.</figcaption></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":2} -->
<h2 class="wp-block-heading">The Future of Fashion is Functional</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>As we advance further into the decade, the distinction between high fashion and functional sportswear will continue to dissolve. The <strong>${focus_keyword}</strong> represents the pinnacle of this synthesis. It is an investment in both your personal style and a more sustainable future. We invite you to be part of this movement. Elevate your everyday attire and embrace the new standard of modern wear. Learn more about our mission and design philosophy on our <a href="https://www.atisamani.com/about-us/">About Us</a> page, and step into the future of streetwear with Atis Amani.</p>
<!-- /wp:paragraph -->
`;

        const post_data = {
            title: seo_title,
            content: html_content,
            status: "draft",
            meta: {
                rank_math_title: seo_title,
                rank_math_description: meta_description,
                rank_math_focus_keyword: focus_keyword
            }
        };

        console.log("Publishing Draft to WordPress...");
        const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': authHeader
            },
            body: JSON.stringify(post_data)
        });

        if (!postRes.ok) {
            const txt = await postRes.text();
            throw new Error(`Post upload failed: ${postRes.status} ${txt}`);
        }

        const postJson = await postRes.json();
        console.log("Success!");
        console.log(`Draft Preview URL: ${postJson.link}&preview=true`);

    } catch (err) {
        console.error(err);
    }
}

main();
