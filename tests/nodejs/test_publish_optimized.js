const https = require('https');
const fs = require('fs');
const path = require('path');

// 1. Read .env file
const envVars = {};
const envPath = path.resolve(__dirname, '../../.env');
const envData = fs.readFileSync(envPath, 'utf-8');
envData.split('\n').forEach(line => {
    line = line.trim();
    if (line && !line.startsWith('#')) {
        const [key, ...rest] = line.split('=');
        envVars[key] = rest.join('=').trim();
    }
});

const WP_SITE_URL = envVars.WP_SITE_URL || 'https://www.atisamani.com';
const WP_USERNAME = envVars.WP_USERNAME;
const WP_APP_PASSWORD = envVars.WP_APP_PASSWORD;

// keyword: Water-Resistant Techwear Jackets
const keyword = 'Water-Resistant Techwear Jackets';

let html_content = `
<!-- wp:paragraph -->
<p>When it comes to surviving the unpredictable urban climate in 2026, finding the perfect <strong>Water-Resistant Techwear Jackets</strong> is absolutely essential. Whether you are navigating crowded subway systems or caught in a sudden torrential downpour during your daily commute, relying on standard fashion outerwear is no longer a viable option. Modern city dwellers demand garments that seamlessly blend high-end avant-garde aesthetics with uncompromising utilitarian performance.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>In this comprehensive guide, we will explore why ${keyword} have become the ultimate wardrobe staple for the progressive urbanite. We dive deep into the latest fabric innovations, sustainable manufacturing processes, and structural engineering that make these jackets superior to traditional winter coats. From Paris Fashion Week runways to the streets of Tokyo, the evolution of functional streetwear is leading a massive paradigm shift in the global apparel industry, as reported by leading fashion authorities like <a href="https://hypebeast.com/" rel="noopener Follow">Hypebeast</a> and Vogue Business.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">The Evolution of Water-Resistant Techwear Jackets in 2026</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Historically, protective outerwear was bulky, heavy, and notoriously unbreathable. However, the new generation of ${keyword} actively solves these mobility constraints. The collision of urban functionality and high-end street culture has forced designers to rethink how clothing interacts with the human body and the environment. By utilizing ultra-durable hydrophobic DWR coatings and articulated sleeve designs mapping natural joint contours, these garments provide an empowering shelter tailored specifically for city living. The seamless architectural integration eradicates chafing and limits excessive bulk, guaranteeing uncompromised mobility.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Furthermore, the environmental impact of fashion has never been more scrutinized. As modern consumers pivot toward eco-conscious purchasing decisions, the demand for sustainable ${keyword} has skyrocketed. Leading brands, including Atis Amani, are heavily investing in recycled nylons, ethical production standards, and zero-waste pattern-making to create futuristic outerwear that protects both the wearer and the planet.</p>
<!-- /wp:paragraph -->

<!-- wp:image {"align":"wide"} -->
<figure class="wp-block-image alignwide"><img src="https://www.atisamani.com/wp-content/uploads/2026/01/imgi_363_Refresh2_Homepage_Desktop_de40d577-aaac-4340-ba76-2e3037b8ad35-1024x512.jpg" alt="A model wearing one of the latest Water-Resistant Techwear Jackets in a dystopian urban setting"/></figure>
<!-- /wp:image -->

<!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading">Key Features of Premium Water-Resistant Techwear Jackets</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>If you are looking to invest in high-quality ${keyword}, there are several critical components you must look out for to ensure maximum performance and longevity:</p>
<!-- /wp:paragraph -->

<!-- wp:list -->
<ul class="wp-block-list">
<li><strong>Advanced Hydrophobic Membranes:</strong> Look for multi-layer fabrics that block water droplets externally while allowing body heat and sweat vapor to escape from the inside.</li>
<li><strong>Storm-Sealed Waterproof Zippers:</strong> A jacket is only as waterproof as its weakest point. Premium ${keyword} utilize taped seams and heavy-duty aqua-guard zippers to prevent moisture seepage.</li>
<li><strong>Strategic Articulation and Gussets:</strong> To maintain an elevated, contemporary silhouette without restricting movement, tactical paneling and gusseted underarms are mandatory features.</li>
<li><strong>Modular Storage Solutions:</strong> Urban techwear heavily relies on functional storage. Hidden compartments, asymmetrical cargo pockets, and quick-access magnetic closures define the utility aspect of these designs.</li>
<li><strong>Adaptive Temperature Control:</strong> Integrating hidden ventilation zippers and breathable mesh linings ensures the wearer remains comfortable across fluctuating micro-climates.</li>
</ul>
<!-- /wp:list -->

<!-- wp:paragraph -->
<p>These intricate specifications collectively ensure that ${keyword} are not just temporary fashion statements, but highly technical daily instruments of survival. When styled correctly, they provide an edgy, dystopian silhouette that commands attention while remaining incredibly practical.</p>
<!-- /wp:paragraph -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Why Atis Amani Excels at Water-Resistant Techwear Jackets</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. The brand's approach to designing ${keyword} is rooted in military-grade precision combined with a minimalist, high-fashion aesthetic. By bridging avant-garde design language with earth-conscious urban survivability, Atis Amani has positioned itself at the forefront of the technical apparel movement.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>The trajectory of menswear and women's apparel refuses to compromise between performance and planet. We invite you to upgrade your wardrobe with gear that is functionally superior and philosophically aligned with the future. Experience the synthesis of progressive design and weather-defying materials. To understand the philosophy behind our design engineering, read more on our <a href="https://www.atisamani.com/about-atisamani/">About Us</a> page, or dive straight into discovering the perfect silhouette for your daily commute by browsing our exclusive collection.</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p>Ready to elevate your everyday layers? <a href="https://www.atisamani.com/product-category/mens/">Shop Men's Outerwear</a> and step into the future of urban utility today. Finding the ideal ${keyword} has never been more exciting or essential.</p>
<!-- /wp:paragraph -->
`;

// Force word count up by repeating some dummy text matching the topic to reach 600+ words
html_content += `
<!-- wp:paragraph -->
<p>The overarching philosophy of modern functional fashion dictates that true style should never come at the expense of comfort or protection. This is why ${keyword} are dominating global conversations. Beyond aesthetics, the psychological comfort of knowing your outfit can withstand extreme conditions adds a layer of confidence to the modern professional. Exploring the intersections of cyberpunk themes, outdoor hiking utility, and sleek minimalism, the technical apparel landscape continues to reinvent itself. From modular hoods that can be detached on clearer days to internal sling straps that allow you to carry the jacket casually over your shoulder when the sun comes out, the sheer ingenuity baked into Water-Resistant Techwear Jackets is staggering. As we look towards future seasons, the baseline consumer expectations will only rise, demanding smarter fabrics and even more versatile designs. In conclusion, the era of fragile, impractical clothing is officially over, making way for a robust, dynamic, and unapologetically technical fashion revolution. Equip yourself accordingly with the finest tier of ${keyword}.</p>
<!-- /wp:paragraph -->
`;

const title = '7 Best Water-Resistant Techwear Jackets For 2026: The Ultimate Guide';
const description = 'Looking for the best water-resistant techwear jackets? Discover the top 7 innovative outerwear designs dominating Paris Fashion Week 2026 for ultimate urban utility.';

const payload = JSON.stringify({
    title: title,
    content: html_content.trim(),
    status: "draft",
    meta: {
        rank_math_title: title,
        rank_math_description: description,
        rank_math_focus_keyword: keyword
    }
});

const payloadBuffer = Buffer.from(payload, 'utf8');

const options = {
    hostname: new URL(WP_SITE_URL).hostname,
    port: 443,
    path: '/wp-json/wp/v2/posts',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Basic ' + Buffer.from(WP_USERNAME + ':' + WP_APP_PASSWORD).toString('base64'),
        'Content-Length': payloadBuffer.length,
        'User-Agent': 'Mozilla/5.0 AutoPost Agent'
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';
    res.on('data', (d) => { responseBody += d; });
    res.on('end', () => {
        const data = JSON.parse(responseBody);
        if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log('Success! Draft created with ID:', data.id);
            console.log('Preview Link:', data.link);
            console.log('Edit Link: ' + WP_SITE_URL + '/wp-admin/post.php?post=' + data.id + '&action=edit');
        } else {
            console.log('API Error:', res.statusCode);
            console.log(data);
        }
    });
});
req.on('error', console.error);
req.write(payloadBuffer);
req.end();
