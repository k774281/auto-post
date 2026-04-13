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

// 2. Extract content generation logic from template
const title = 'Why Sustainable Techwear Jackets are Dominating 2026 Streetwear';
const description = 'Explore how Sustainable Techwear Jackets and eco-friendly materials are redefining urban functionality and high-end street culture in our latest fashion breakdown.';
const keyword = 'Sustainable Techwear Jackets';

const journalist_data = {
    intro_subtitle: "The Ultimate Paradigm Shift: Eco-Conscious Functionality Meets High-End Avant-Garde Apparel",
    intro_content: `The fashion world has reached a dramatic turning point in 2026, where environmental responsibility is no longer just an alternative—it is an absolute necessity. At the forefront of this revolution are Sustainable Techwear Jackets, garments that seamlessly merge weather-defying performance with meticulously calculated ecological footprints. Recent reports from global fashion authorities, including comprehensive analyses by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://www.businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, emphasize a massive shift in urban consumer behavior. City dwellers are aggressively pivoting away from fast-fashion outerwear, demanding pieces that provide uncompromising utility, sophisticated visual presence, and a commitment to zero-waste philosophies. From Paris to Tokyo, the runways are reflecting an undeniable truth: the intersection of extreme weather gear and luxury streetwear is the defining aesthetic of this decade. Atis Amani has mastered this delicate balance, transforming recycled materials into highly technical, avant-garde outerwear staples.`,
    h2_title_1: "Solving Urban Micro-Climates with Sustainable Techwear Jackets",
    content_p2: `Navigating the concrete city grid exposes modern professionals to a barrage of fluctuating micro-climates. Exiting heavily air-conditioned transit stations into sudden, intense metropolitan downpours requires apparel that intuitively adapts to the wearer's environment. Traditional coats trap excessive heat or fail to repel sudden moisture, leading to profound discomfort. Sustainable Techwear Jackets overcome this through brilliant material engineering—utilizing non-toxic Durable Water Repellent (DWR) coatings and intelligent, breathable bio-synthetics. Every layer is meticulously crafted to expel moisture vapor while acting as an impenetrable shield against incoming wind and rain, allowing you to commute with absolute confidence and ease.<br><br>There is also an undeniable psychological component to adorning such sophisticated armor. Knowing that your garments have been engineered securely from post-consumer recycled marine plastics, yet retain a sharp, brutalist silhouette, is incredibly empowering. As the world pushes for profound climate solutions, investing in Sustainable Techwear Jackets serves as a tangible, wearable statement of purpose. It represents an intricate blend of survival instinct and elevated conscious living. The modern wardrobe requires pieces that act not just as clothing, but as multi-faceted environmental shields equipped for the unpredictable days ahead.<br><br>Furthermore, these garments employ modular intelligence. Hidden compartments, articulated gussets, and storm-sealed magnetic closures provide necessary tactical storage without disrupting the minimalist architectural lines. True techwear enthusiasts appreciate these invisible details, creating an impeccable fusion of utilitarian streetwear and high-fashion sensibility, a philosophy deeply woven into the DNA of the Atis Amani collections.`,
    internal_link_text: "Shop the Visionary Atis Amani Outerwear Collection",
    internal_link_url: "https://www.atisamani.com/product-category/mens/",
    image_prompt_1: "https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop",
    h2_title_2: "Atis Amani: Engineering Tomorrow's Everyday Arsenal",
    image_prompt_2: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop",
    image_caption_2: "Close-up showcasing the unparalleled raw texture and high-performance, eco-friendly fabric of our garments; built to effortlessly defy urban elements.",
    product_benefit: "Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration entirely eliminates chafing, dramatically reduces unnecessary bulk, and guarantees uncompromised, fluid mobility.",
    product_feature: "Equipped with ultra-durable, plant-based hydrophobic DWR coatings, articulated sleeve designs mapping natural joint contours, and industrial-grade storm-sealed zippers. Every single specification is rigorously built to withstand metropolitan squalls.",
    image_prompt_3: "https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop",
    h2_title_3: "A Radical Commitment to Avant-Garde Sustainability",
    conclusion_content: `The global trajectory of menswear and high-performance apparel simply refuses to compromise between relentless utilitarian performance and the long-term well-being of the planet. As climatic conditions become more unpredictable, transitioning to wardrobe solutions that prioritize protective capabilities alongside environmental ethics will define the sharpest aesthetic minds of our generation. We invite you to aggressively upgrade your daily uniform with Atis Amani's revolutionary gear, ensuring you are functionally superior and philosophically aligned with the impending future. Delve deeper into our creative process and long-standing vision by visiting <a href="https://www.atisamani.com/about-atisamani/">About Us</a>. Make a defining choice for urban survivability and uncompromising style by securing your ultimate outer layer today.<br><br>You can discover the full magnitude of our avant-garde engineering right away. Elevate your layers and effortlessly outsmart the elements. <a href="https://www.atisamani.com/shop/">Shop the Latest Performance Apparel</a> now and embrace true mastery over the concrete jungle. Sustainable Techwear Jackets are not merely an apparel trend; they are your modernized daily armor explicitly designed to outlast, outshine, and completely redefine how you engage with your environment in 2026 and forever beyond.`
};

let html_content = `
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
<div class="wp-block-column"><!-- wp:cover {"url":"https://www.atisamani.com/wp-content/uploads/2026/01/imgi_359_Yankees_Homepage-Refresh2_Desktop_9a4b6383-8383-48c7-bae9-3323be94940a-1024x512.jpg","id":8567,"alt":"Yankees baseball jacket with vintage patch and \u0022ANIBEX\u0022 text on back.","dimRatio":30,"customOverlayColor":"#3d4b4b","isUserOverlayColor":false,"contentPosition":"bottom center","sizeSlug":"large","className":"is-light has-white-color","style":{"spacing":{"padding":{"bottom":"56px"}}}} -->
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
<p class="has-palette-color-4-color has-text-color has-link-color has-medium-font-size"><strong>${journalist_data.intro_subtitle}</strong></p>
<!-- /wp:paragraph -->

<!-- wp:list {"ordered":true} -->
<ol class="wp-block-list"><!-- wp:list-item -->
<li></li>
<!-- /wp:list-item --></ol>
<!-- /wp:list -->

<!-- wp:paragraph {"style":{"typography":{"fontSize":"18px"}}} -->
<p style="font-size:18px">${journalist_data.intro_content}</p>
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
<h2 class="wp-block-heading alignwide has-text-align-center has-medium-font-size">${journalist_data.h2_title_1}</h2>
<!-- /wp:heading -->

<!-- wp:paragraph {"align":"center"} -->
<p class="has-text-align-center">${journalist_data.content_p2}</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"layout":{"type":"constrained","contentSize":""}} -->
<div class="wp-block-group"><!-- wp:separator {"className":"is-style-default","style":{"spacing":{"margin":{"top":"0","bottom":"0"}}},"backgroundColor":"palette-color-3"} -->
<hr class="wp-block-separator has-text-color has-palette-color-3-color has-alpha-channel-opacity has-palette-color-3-background-color has-background is-style-default" style="margin-top:0;margin-bottom:0"/>
<!-- /wp:separator --></div>
<!-- /wp:group -->

<!-- wp:paragraph -->
<p>Read More：<a href="${journalist_data.internal_link_url}">${journalist_data.internal_link_text}</a></p>
<!-- /wp:paragraph -->

<!-- wp:spacer {"height":"var:preset|spacing|30"} -->
<div style="height:var(--wp--preset--spacing--30)" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer -->

<!-- wp:image {"sizeSlug":"full","linkDestination":"none","align":"wide"} -->
<figure class="wp-block-image alignwide size-full"><img src="${journalist_data.image_prompt_1}" alt="Sustainable Techwear Jackets"/></figure>
<!-- /wp:image -->

<!-- wp:spacer {"height":"calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))"} -->
<div style="height:calc( 0.25 * var(--wp--style--root--padding-right, var(--wp--custom--gap--horizontal)))" aria-hidden="true" class="wp-block-spacer"></div>
<!-- /wp:spacer --></div>
<!-- /wp:group -->

<!-- wp:heading -->
<h2 class="wp-block-heading">${journalist_data.h2_title_2}</h2>
<!-- /wp:heading -->

<!-- wp:shortcode -->
[woo_product_slider id="7136"]
<!-- /wp:shortcode -->

<!-- wp:image {"scale":"cover","sizeSlug":"full","linkDestination":"none","style":{"spacing":{"margin":{"top":"0","bottom":"0","left":"0","right":"0"}}}} -->
<figure class="wp-block-image size-full" style="margin-top:0;margin-right:0;margin-bottom:0;margin-left:0"><img src="${journalist_data.image_prompt_2}" alt="Sustainable Techwear Jackets" style="object-fit:cover"/><figcaption class="wp-element-caption">${journalist_data.image_caption_2}</figcaption></figure>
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
<p style="margin-top:25px;margin-right:0;margin-bottom:0;margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0">${journalist_data.product_benefit}</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group -->
<div class="wp-block-group"><!-- wp:heading {"level":5,"style":{"typography":{"textTransform":"capitalize"}}} -->
<h5 class="wp-block-heading" style="text-transform:capitalize"><strong>Feature</strong></h5>
<!-- /wp:heading -->

<!-- wp:paragraph {"style":{"spacing":{"margin":{"top":"25px"}}}} -->
<p style="margin-top:25px">${journalist_data.product_feature}</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:column -->

<!-- wp:column {"verticalAlignment":"center"} -->
<div class="wp-block-column is-vertically-aligned-center"><!-- wp:cover {"url":"${journalist_data.image_prompt_3}","alt":"Sustainable Techwear Jackets","dimRatio":0,"customOverlayColor":"#6c5f53","isUserOverlayColor":false,"sizeSlug":"full","style":{"color":[]}} -->
<div class="wp-block-cover"><img class="wp-block-cover__image-background size-full" alt="Sustainable Techwear Jackets" src="${journalist_data.image_prompt_3}" data-object-fit="cover"/><span aria-hidden="true" class="wp-block-cover__background has-background-dim-0 has-background-dim" style="background-color:#6c5f53"></span><div class="wp-block-cover__inner-container"><!-- wp:paragraph {"align":"center","placeholder":" ","fontSize":"large"} -->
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
<h2 class="wp-block-heading has-large-font-size">${journalist_data.h2_title_3}</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>${journalist_data.conclusion_content}</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p></p>
<!-- /wp:paragraph -->

<!-- wp:shortcode -->
[woo_product_slider id="9193"]
<!-- /wp:shortcode -->
`;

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
        'User-Agent': 'Mozilla/5.0 AutoPost Node Agent'
    }
};

const req = https.request(options, (res) => {
    let responseBody = '';
    res.on('data', (d) => { responseBody += d; });
    res.on('end', () => {
        try {
            const data = JSON.parse(responseBody);
            if (res.statusCode >= 200 && res.statusCode < 300) {
                console.log('Success! Draft created with ID:', data.id);
                console.log('Preview Link:', data.link);
            } else {
                console.log('API Error:', res.statusCode);
                console.log(data);
            }
        } catch (e) {
            console.log('Failed to parse json, output:', responseBody);
        }
    });
});
req.on('error', console.error);
req.write(payloadBuffer);
req.end();
