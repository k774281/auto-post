const fs = require('fs');
const https = require('https');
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

// 2. Prepare HTML Content
const html_content = `
<!-- wp:group {"metadata":{"name":"Featured Category Triple","categories":["woo-commerce","featured-selling"],"patternName":"woocommerce-blocks/featured-category-triple"},"align":"full","style":{"spacing":{"padding":{"top":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","bottom":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","left":"var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))","right":"var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal))"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"constrained","justifyContent":"center"}} -->
<div class="wp-block-group alignfull" style="margin-top:0;margin-bottom:0;padding-top:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-right:var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal));padding-bottom:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-left:var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))"><!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:columns {"metadata":{"categories":["woo-commerce"],"patternName":"woocommerce-blocks/featured-category-triple","name":"Featured Category Triple"},"align":"wide","style":{"spacing":{"blockGap":{"top":"0px","left":"0px"},"padding":{"right":"0","left":"0","top":"0","bottom":"0"},"margin":{"top":"0px","bottom":"0px"}}}} -->
<div class="wp-block-columns alignwide" style="margin-top:0px;margin-bottom:0px;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:column -->
<div class="wp-block-column"><!-- wp:cover {"url":"https://www.atisamani.com/wp-content/uploads/2026/01/imgi_363_Refresh2_Homepage_Desktop_de40d577-aaac-4340-ba76-2e3037b8ad35-1024x512.jpg","id":8570,"alt":"Elegant woman wearing a stylish dark brown striped coat on city rooftop, fashion photography.","dimRatio":30,"customOverlayColor":"#95989d","isUserOverlayColor":false,"contentPosition":"bottom center","isDark":false,"sizeSlug":"large","className":"is-light has-white-color","style":{"spacing":{"padding":{"bottom":"56px"}}}} -->
<div class="wp-block-cover is-light has-custom-content-position is-position-bottom-center has-white-color" style="padding-bottom:56px"><img class="wp-block-cover__image-background wp-image-8570 size-large" alt="Elegant woman wearing a stylish dark brown striped coat on city rooftop, fashion photography." src="https://www.atisamani.com/wp-content/uploads/2026/01/imgi_363_Refresh2_Homepage_Desktop_de40d577-aaac-4340-ba76-2e3037b8ad35-1024x512.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-30 has-background-dim" style="background-color:#95989d"></span><div class="wp-block-cover__inner-container"><!-- wp:heading {"textAlign":"center","level":4,"style":{"spacing":{"margin":{"bottom":"24px"}},"elements":{"link":{"color":{"text":"var:preset|color|palette-color-8"}}}},"textColor":"palette-color-8"} -->
<h4 class="wp-block-heading has-text-align-center has-palette-color-8-color has-text-color has-link-color" style="margin-bottom:24px">WOMEN</h4>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center","style":{"elements":{"link":{"color":{"text":"var:preset|color|palette-color-7"}}}},"textColor":"palette-color-7"} -->
<p class="has-text-align-center has-palette-color-7-color has-text-color has-link-color"><a href="https://www.atisamani.com/product-category/womens">SHOP NOW</a></p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:cover {"url":"https://www.atisamani.com/wp-content/uploads/2026/01/imgi_359_Yankees_Homepage-Refresh2_Desktop_9a4b6383-8383-48c7-bae9-3323be94940a-1024x512.jpg","id":8567,"alt":"Yankees baseball jacket with vintage patch and \\"ANIBEX\\" text on back.","dimRatio":30,"customOverlayColor":"#3d4b4b","isUserOverlayColor":false,"contentPosition":"bottom center","sizeSlug":"large","className":"is-light has-white-color","style":{"spacing":{"padding":{"bottom":"56px"}}}} -->
<div class="wp-block-cover has-custom-content-position is-position-bottom-center is-light has-white-color" style="padding-bottom:56px"><img class="wp-block-cover__image-background wp-image-8567 size-large" alt="Yankees baseball jacket with vintage patch and &quot;ANIBEX&quot; text on back." src="https://www.atisamani.com/wp-content/uploads/2026/01/imgi_359_Yankees_Homepage-Refresh2_Desktop_9a4b6383-8383-48c7-bae9-3323be94940a-1024x512.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-30 has-background-dim" style="background-color:#3d4b4b"></span><div class="wp-block-cover__inner-container"><!-- wp:heading {"textAlign":"center","level":4,"style":{"spacing":{"margin":{"bottom":"24px"}},"elements":{"link":{"color":{"text":"var:preset|color|palette-color-7"}}}},"textColor":"palette-color-7"} -->
<h4 class="wp-block-heading has-text-align-center has-palette-color-7-color has-text-color has-link-color" style="margin-bottom:24px">MEN</h4>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center","style":{"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"spacing":{"padding":{"top":"0","bottom":"0"},"margin":{"top":"0","bottom":"0"}}}} -->
<p class="has-text-align-center has-link-color" style="margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0"><a href="https://www.atisamani.com/product-category/mens/">SHOP NOW</a></p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover --></div>
<!-- /wp:column -->

<!-- wp:column -->
<div class="wp-block-column"><!-- wp:cover {"url":"https://www.atisamani.com/wp-content/uploads/2026/01/imgi_364_Refresh1_Homepage_Desktop_1ee95cb3-1184-4874-88bb-de0f603bbc88-1024x512.jpg","id":8571,"alt":"Warm winter clothing for kids, cozy furry hats, and snow-themed fashion from Atisamani.","dimRatio":30,"customOverlayColor":"#7c87a3","isUserOverlayColor":false,"contentPosition":"bottom center","isDark":false,"sizeSlug":"large","className":"is-light has-white-color","style":{"spacing":{"padding":{"bottom":"56px"}},"elements":{"link":{"color":{"text":"var:preset|color|palette-color-7"}}}},"textColor":"palette-color-7"} -->
<div class="wp-block-cover is-light has-custom-content-position is-position-bottom-center has-white-color has-palette-color-7-color has-text-color has-link-color" style="padding-bottom:56px"><img class="wp-block-cover__image-background wp-image-8571 size-large" alt="Warm winter clothing for kids, cozy furry hats, and snow-themed fashion from Atisamani." src="https://www.atisamani.com/wp-content/uploads/2026/01/imgi_364_Refresh1_Homepage_Desktop_1ee95cb3-1184-4874-88bb-de0f603bbc88-1024x512.jpg" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-30 has-background-dim" style="background-color:#7c87a3"></span><div class="wp-block-cover__inner-container"><!-- wp:heading {"textAlign":"center","level":4,"style":{"spacing":{"margin":{"bottom":"24px"}},"elements":{"link":{"color":{"text":"var:preset|color|palette-color-7"}}}},"textColor":"palette-color-7"} -->
<h4 class="wp-block-heading has-text-align-center has-palette-color-7-color has-text-color has-link-color" style="margin-bottom:24px">KID</h4>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center","style":{"elements":{"link":{"color":{"text":"var:preset|color|white"}}},"spacing":{"padding":{"top":"0","bottom":"0"},"margin":{"top":"0","bottom":"0"}}}} -->
<p class="has-text-align-center has-link-color" style="margin-top:0;margin-bottom:0;padding-top:0;padding-bottom:0"><a href="https://www.atisamani.com/product-category/kids/">SHOP NOW</a></p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer --></div>
<!-- /wp:group -->

<!-- wp:spacer {"height":"55px"} -->
<div style="height:55px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:paragraph {"style":{"elements":{"link":{"color":{"text":"var:preset|color|palette-color-4"}}}},"textColor":"palette-color-4","fontSize":"medium"} -->
<p class="has-palette-color-4-color has-text-color has-link-color has-medium-font-size"><strong>A New Era of Outerwear: Navigating the Intersection of Parisian Elegance and Technical Innovation</strong></p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li></li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph {"style":{"typography":{"fontSize":"18px"}}} -->
<p style="font-size:18px">The fashion world is steadily marching toward a future where harsh environmental realities seamlessly blend with uncompromising aesthetics. This transformation was most evident during the recent Paris Fashion Week SS26, as designers dramatically redefined modern layering principles. At the heart of this revolution is a surging demand for <strong>Water-Resistant Techwear Jackets</strong>. Once strictly confined to outdoor adventure brands and utilitarian workwear lines, these advanced garments have now secured their position on international luxury runways. Leading streetwear commentators, including <a href="https://hypebeast.com/"><em>Hypebeast</em></a>, highlighted the top outerwear and layers spotted across the French capital, signaling a stark transition—outerwear is no longer an afterthought, but the commanding center of contemporary wardrobe dynamics. For brands like Atis Amani, this shift validates a long-standing ethos: functional apparel must bridge avant-garde aesthetics with earth-conscious urban survivability.</p>
<!-- /wp:paragraph -->

<!-- wp:spacer {"height":"61px"} -->
<div style="height:61px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:group {"metadata":{"name":"Intro","categories":["woo-commerce","intro"],"patternName":"woocommerce-blocks/centered-content-with-image-below"},"align":"full","className":"alignfull","style":{"spacing":{"padding":{"top":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","bottom":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","left":"var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))","right":"var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal))"},"margin":{"top":"0","bottom":"0"}}},"layout":{"type":"constrained","justifyContent":"center"}} -->
<div class="wp-block-group alignfull" style="margin-top:0;margin-bottom:0;padding-top:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-right:var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal));padding-bottom:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-left:var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))"><!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:group {"metadata":{"name":"Content"},"layout":{"type":"constrained","contentSize":"580px"}} -->
<div class="wp-block-group"><!-- wp:heading {"textAlign":"center","align":"wide","fontSize":"medium"} -->
<h2 class="wp-block-heading alignwide has-text-align-center has-medium-font-size">Solving Urban Commute Pain Points with Water-Resistant Techwear Jackets</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">The collision of urban functionality and high-end street culture is not merely a passing phase. Modern city dwellers face unpredictable micro-climates, from sudden downpours to sharp temperature drops within subway transit systems. Traditional outerwear often falls short, plunging wearers into uncomfortable, restrictive scenarios. The new generation of Water-Resistant Techwear Jackets, however, actively eliminates these mobility constraints. They incorporate intelligent fabric treatments that repel moisture without sacrificing vital breathability. By prioritizing movement and structural integrity, these garments offer an empowering shelter tailored specifically for the progressive urbanite.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":""}} -->
<div class="wp-block-group"><!-- wp:separator {"className":"is-style-default","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}},"backgroundColor":"palette-color-3"} -->
<hr class="wp-block-separator has-text-color has-palette-color-3-color has-alpha-channel-opacity has-palette-color-3-background-color has-background is-style-default" style="margin-top:0;margin-bottom:0"/>
<!-- /wp:separator --></div>
<!-- /wp:group -->

<!-- wp:paragraph -->
<p>Read More: <a href="https://www.atisamani.com/shop/">Discover the Full Urban Utility Collection</a></p>
<!-- /wp:paragraph -->

<!-- wp:spacer {"height":"var:preset|spacing|30"} -->
<div style="height:var(--wp--preset--spacing--30)" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:image {"sizeSlug":"full","linkDestination":"none","align":"wide"} -->
<figure class="wp-block-image alignwide size-full"><img src="https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop" alt="Water-Resistant Techwear Jackets"/></figure>
<!-- /wp:image -->

<!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer --></div>
<!-- /wp:group -->

<!-- wp:heading -->
<h2 class="wp-block-heading">Atis Amani: Engineering Tomorrow's Everyday Arsenal</h2>
<!-- /wp:heading -->

<!-- wp:shortcode -->
[woo_product_slider id="7136"]
<!-- /wp:shortcode -->

<!-- wp:image {"scale":"cover","sizeSlug":"full","linkDestination":"none","style":{"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}}} -->
<figure class="wp-block-image size-full" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0"><img src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop" alt="Water-Resistant Techwear Jackets" style="object-fit:cover"/><figcaption class="wp-element-caption">Close-up capturing the raw texture of our advanced hydrophobic fabrics, built to defy the elements in absolute style.</figcaption></figure>
<!-- /wp:image -->

<!-- wp:spacer {"height":"62px"} -->
<div style="height:62px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:group {"metadata":{"categories":["woo-commerce","featured-selling"],"patternName":"woocommerce-blocks/hero-product-chessboard","name":"Hero Product Chessboard"},"align":"full","style":{"spacing":{"padding":{"top":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","bottom":"calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))","left":"var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))","right":"var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal))"},"margin":{"top":"0","bottom":"0"},"blockGap":"0"}},"layout":{"type":"constrained","justifyContent":"center"}} -->
<div class="wp-block-group alignfull" style="margin-top:0;margin-bottom:0;padding-top:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-right:var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal));padding-bottom:calc( 0.5 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)));padding-left:var(--wp--style--root--padding-left, var(--wp--custom--gap--horizontal))"><!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:columns {"align":"full","style":{"spacing":{"padding":{"top":"0","right":"0","bottom":"0","left":"0"},"blockGap":{"top":"0","left":"0"}}}} -->
<div class="wp-block-columns alignfull" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:column {"verticalAlignment":"center","style":{"spacing":{"padding":{"top":"0","right":"0","bottom":"0","left":"0"}}}} -->
<div class="wp-block-column is-vertically-aligned-center" style="padding-top:0;padding-right:0;padding-bottom:0;padding-left:0"><!-- wp:group {"style":{"spacing":{"padding":{"right":"50px","left":"50px","top":"50px","bottom":"50px"},"blockGap":"50px"}},"layout":{"type":"constrained"}} -->
<div class="wp-block-group" style="padding-top:50px;padding-right:50px;padding-bottom:50px;padding-left:50px"><!-- wp:group -->
<div class="wp-block-group"><!-- wp:heading {"level":5,"style":{"typography":{"textTransform":"capitalize"}}} -->
<h5 class="wp-block-heading" style="text-transform:capitalize"><strong>Benefit</strong></h5>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"spacing":{"padding":{"top":"0","right":"0","bottom":"0","left":"0"},"margin":{"top":"25px","right":"0","bottom":"0","left":"0"}}}} -->
<p style="margin-top:25px;margin-right:0;margin-bottom:0;margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0">Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration eradicates chafing, limits excessive bulk, and guarantees uncompromised mobility—allowing you to flow through the concrete jungle unhindered.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group -->
<div class="wp-block-group"><!-- wp:heading {"level":5,"style":{"typography":{"textTransform":"capitalize"}}} -->
<h5 class="wp-block-heading" style="text-transform:capitalize"><strong>Feature</strong></h5>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"spacing":{"margin":{"top":"25px"}}}} -->
<p style="margin-top:25px">Equipped with ultra-durable hydrophobic DWR coatings, articulated sleeves mapping natural joint contours, and storm-sealed waterproof zippers. Every minute specification is rigorously engineered to withstand metropolitan squalls while retaining an undeniably elevated, contemporary silhouette.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center"} -->
<div class="wp-block-column is-vertically-aligned-center"><!-- wp:cover {"url":"https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop","alt":"Water-Resistant Techwear Jackets","dimRatio":0,"customOverlayColor":"#6c5f53","isUserOverlayColor":false,"sizeSlug":"full","style":{"color":[]}} -->
<div class="wp-block-cover"><img class="wp-block-cover__image-background size-full" alt="Water-Resistant Techwear Jackets" src="https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-0 has-background-dim" style="background-color:#6c5f53"></span><div class="wp-block-cover__inner-container"><!-- wp:paragraph {"align":"center","placeholder":" ","fontSize":"large"} -->
<p class="has-text-align-center has-large-font-size"></p>
<!-- /wp:paragraph --></div></div>
<!-- /wp:cover --></div>
<!-- /wp:column --></div>
<!-- /wp:columns -->

<!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer --></div>
<!-- /wp:group -->

<!-- wp:spacer {"height":"58px"} -->
<div style="height:58px" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:heading {"fontSize":"large"} -->
<h2 class="wp-block-heading has-large-font-size">A Commitment to Avant-Garde Sustainability</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>As Paris Fashion Week brilliantly showcased, the trajectory of menswear and women's apparel refuses to compromise between performance and planet. We invite you to upgrade your wardrobe with gear that is functionally superior and philosophically aligned with the future. Experience the synthesis of progressive design and weather-defying materials. Elevate your everyday layers by visiting <a href="https://www.atisamani.com/about-atisamani/">About Us</a> to understand our mission, or gear up directly from the latest Atis Amani collections.</p>
<!-- /wp:paragraph -->

<!-- wp:shortcode -->
[woo_product_slider id="9193"]
<!-- /wp:shortcode -->
`;

// 3. Build JSON payload
const payload = JSON.stringify({
    title: "Paris Fashion Week SS26: Why Water-Resistant Techwear Jackets Rule Outerwear Layers",
    content: html_content.trim(),
    status: "draft",
    meta: {
        rank_math_title: "Paris Fashion Week SS26: Why Water-Resistant Techwear Jackets Rule Outerwear Layers",
        rank_math_description: "Discover how water-resistant techwear jackets and avant-garde layering dominated Paris Fashion Week SS26, defining the future of urban functional fashion.",
        rank_math_focus_keyword: "Water-Resistant Techwear Jackets"
    }
});

// 4. Make POST request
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
        try {
            const data = JSON.parse(responseBody);
            if (res.statusCode >= 200 && res.statusCode < 300) {
                console.log('Success! Draft created.');
                console.log('Preview Link:', data.link);
                console.log('Edit Link: ' + WP_SITE_URL + '/wp-admin/post.php?post=' + data.id + '&action=edit');
            } else {
                console.log('API Error:', res.statusCode);
                console.log(data);
            }
        } catch (e) {
            console.log('Error parsing JSON:', e.message);
            console.log(responseBody);
        }
    });

});

req.on('error', (e) => {
    console.error('Request Error:', e);
});

req.write(payloadBuffer);
req.end();
