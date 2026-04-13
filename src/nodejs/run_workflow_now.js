const fs = require('fs');
const path = require('path');
const https = require('https');

const envPath = 'd:/artis.com/auto-post/.env';
const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};
envContent.split('\n').forEach(line => {
    line = line.trim();
    if (line && !line.startsWith('#')) {
        const parts = line.split('=');
        if (parts.length >= 2) {
            envVars[parts[0]] = parts.slice(1).join('=').trim();
        }
    }
});

const WP_SITE_URL = envVars['WP_SITE_URL'] || 'https://www.atisamani.com';
const WP_USERNAME = envVars['WP_USERNAME'];
const WP_APP_PASSWORD = envVars['WP_APP_PASSWORD'];
const authBase64 = Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64');

console.log("Starting publishing script in Node.js...");

function uploadImage(filepath, filename) {
    return new Promise((resolve, reject) => {
        console.log(`Uploading ${filename}...`);
        const fileData = fs.readFileSync(filepath);
        const urlObj = new URL(`${WP_SITE_URL}/wp-json/wp/v2/media`);
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname,
            method: 'POST',
            headers: {
                'Content-Disposition': `attachment; filename="${filename}"`,
                'Content-Type': 'image/png',
                'Authorization': `Basic ${authBase64}`,
                'Content-Length': fileData.length
            }
        };
        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 201) {
                    const json = JSON.parse(data);
                    console.log(`Uploaded! ID: ${json.id}, URL: ${json.source_url}`);
                    resolve(json.source_url);
                } else {
                    reject(`Failed to upload ${filename}: ${res.statusCode} ${data}`);
                }
            });
        });
        req.on('error', reject);
        req.write(fileData);
        req.end();
    });
}

const images = [
    "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\\graphene_jacket_street_1773627365844.png",
    "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\\graphene_jacket_texture_1773627381425.png",
    "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\\graphene_jacket_model_1773627399147.png"
];

const focus_keyword = "Adaptive Graphene Techwear Jacket";
const seo_title = "Why the Adaptive Graphene Techwear Jacket is 2026's Biggest Necessity";
const meta_description = "Discover how the adaptive graphene techwear jacket is reshaping urban streetwear with unmatched climate regulation and eco-conscious engineering.";

const journalist_data_template = {
    "intro_subtitle": "The Final Frontier of Urban Survival & Sartorial Elegance",
    "intro_content": `The modern metropolis has evolved into an unpredictable climate battlefield, fundamentally shifting how we perceive our daily wardrobe. No garment encapsulates this transformation better than the <strong>Adaptive Graphene Techwear Jacket</strong>. Recently highlighted as a cornerstone textile revolution by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, graphene integration is dissolving the boundary between high-end streetwear and laboratory-grade performance gear. For decades, consumers have been forced to choose between the brutalist aesthetic of techwear and the genuine ecological responsibility of sustainable fashion. That compromise is officially dead. The true innovation lies in how these hyper-conductive, whisper-thin layers instinctively detect body heat, redistributing it instantly to prevent both hypothermia and overheating. It's a miraculous symphony of avant-garde design and thermodynamic engineering. At Atis Amani, this precise philosophy drives our creative ethos, engineering silhouettes that protect the wearer while projecting an aura of sophisticated, futuristic utility.`,
    "h2_title_1": "Redefining the Elements with the Adaptive Graphene Techwear Jacket",
    "content_p2": `Entering a torrential downpour after exiting a sweltering subterranean transit station is the ultimate stress test for any urbanite's attire. Conventional fabrics either trap an unbearable wave of humidity or succumb to the relentless assault of rain. The <strong>Adaptive Graphene Techwear Jacket</strong> neutralizes these aggressive fluctuations effortlessly. Graphene's microscopic honeycomb lattice acts as an impenetrable barrier against wind and moisture, while remaining profoundly breathable. This isn't merely weatherproofing; it is an active climate-control system embedded within the fabric's DNA. Beyond the pure technical mastery, there is an overarching psychological armor that this aesthetic provides. Wearing such an advanced garment communicates a distinct readiness—a tactile confidence that you are prepared for any abrupt environmental shift that 2026 can throw your way.<br><br>The architectural cut of these garments cannot be overstated. By eliminating the need for bulky insulation, designers can focus heavily on extreme modularity. Articulated shoulders, hidden magnetic storm flaps, and mathematically precise cargo compartments ensure that function never interrupts the jacket's sleek, menacing drape. In a world increasingly defined by sudden extremes, this gear serves as a sophisticated declaration of urban survivability.`,
    "internal_link_text": "Shop the Visionary Atis Amani Outerwear Collection",
    "internal_link_url": "https://www.atisamani.com/shop/",
    "h2_title_2": "Atis Amani: Engineering the Vanguard of Techwear",
    "image_caption_2": "A macro glimpse into the resilient, hexagonal lattice structure that grants unparalleled weather resistance and thermal regulation to our outerwear.",
    "product_benefit": "By harnessing the thermal conductivity of graphene, Atis Amani completely eradicates the need for cumbersome layers. Our jackets provide a featherweight, streamlined profile that adapts instantly to your body heat, ensuring immaculate comfort across varying urban micro-climates.",
    "product_feature": "Engineered with proprietary nano-weave technology, laser-cut ventilation nodes, articulating sleeve structures for infinite mobility, and fully sealed waterproof zippers. Every component is rigorously tested against extreme metropolitan conditions.",
    "h2_title_3": "The Inevitable Intersection of Future-Proofing and Fashion",
    "conclusion_content": `As we traverse deeper into this decade, the distinction between high fashion and tactical survival wear will continue to evaporate. Investing in an <strong>Adaptive Graphene Techwear Jacket</strong> is no longer merely an aesthetic choice; it is a critical necessity for the modern city-dweller who refuses to compromise on performance or environmental responsibility. We challenge you to leave outdated, inefficient outerwear in the past and step boldly into a new era of proactive apparel design. Whether you are navigating Tokyo's neon-lit rainstorms or the sudden chill of a New York autumn, equip yourself with garments that intelligently respond to your needs. Discover the foundation of our design philosophy on our <a href="https://www.atisamani.com/about-atisamani/">About Us</a> page, and understand precisely why we are obsessively pushing the envelope of modern clothing.<br><br>The future is uncompromising, and your wardrobe must be as well. Elevate your daily uniform and effortlessly command the urban landscape. <a href="https://www.atisamani.com/product-category/mens/">Shop the Latest Men's Performance Apparel</a> and experience the absolute zenith of functional streetwear. Because in the concrete jungle, true luxury is defined by unparalleled capability and visionary style.`
};

async function execute() {
    try {
        const url1 = await uploadImage(images[0], "graphene_jacket_street_1.png");
        const url2 = await uploadImage(images[1], "graphene_jacket_texture_2.png");
        const url3 = await uploadImage(images[2], "graphene_jacket_model_3.png");

        const journalist_data = { ...journalist_data_template };
        journalist_data["image_prompt_1"] = url1;
        journalist_data["image_prompt_2"] = url2;
        journalist_data["image_prompt_3"] = url3;

        const pyPath = 'd:/artis.com/auto-post/src/python/generate_and_publish.py';
        const pyContent = fs.readFileSync(pyPath, 'utf8');
        const startMark = 'html_template = """';
        const startIdx = pyContent.indexOf(startMark) + startMark.length;
        const endIdx = pyContent.indexOf('"""', startIdx);
        const htmlTemplate = pyContent.substring(startIdx, endIdx);

        let processedHtml = htmlTemplate;
        for (const [key, val] of Object.entries(journalist_data)) {
            processedHtml = processedHtml.replace(new RegExp(`\\{${key}\\}`, 'g'), val);
        }

        const payload = {
            title: seo_title,
            content: processedHtml.trim(),
            status: "draft",
            meta: {
                rank_math_title: seo_title,
                rank_math_description: meta_description,
                rank_math_focus_keyword: focus_keyword
            }
        };

        const postBody = JSON.stringify(payload);
        const urlObj = new URL(`${WP_SITE_URL}/wp-json/wp/v2/posts`);
        const options = {
            hostname: urlObj.hostname,
            path: urlObj.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${authBase64}`,
                'User-Agent': 'Mozilla/5.0 AutoPost Agent Node',
                'Content-Length': Buffer.byteLength(postBody)
            }
        };

        const postReq = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                if (res.statusCode === 201) {
                    const json = JSON.parse(data);
                    console.log(`Success! Draft created.`);
                    console.log(`Preview Link: ${json.link}?preview=true`);
                    console.log(`Edit Link: ${WP_SITE_URL}/wp-admin/post.php?post=${json.id}&action=edit`);
                } else {
                    console.error(`Failed to publish draft: ${res.statusCode} ${data}`);
                }
            });
        });
        postReq.on('error', (err) => {
            console.error(`Error publishing:`, err);
        });
        postReq.write(postBody);
        postReq.end();
        
    } catch (e) {
        console.error("Execution error:", e);
    }
}

execute();
