const fs = require('fs');

async function extractTemplate() {
    const data = JSON.parse(fs.readFileSync('atisamani_9152.json', 'utf-8'));
    let content = data.content;

    // Standardize placeholders
    // Title/Intro
    content = content.replace(/<p>The Science of Timeless Aesthetics.*?<\/p>/, '<p>{{INTRO}}</p>');
    
    // Categories
    content = content.replace(/WOMEN/g, '{{CAT1_NAME}}');
    content = content.replace(/MEN/g, '{{CAT2_NAME}}');
    content = content.replace(/KID/g, '{{CAT3_NAME}}');
    content = content.replace(/https:\/\/www.atisamani.com\/product-category\/womens/g, '{{CAT1_URL}}');
    content = content.replace(/https:\/\/www.atisamani.com\/product-category\/mens\//g, '{{CAT2_URL}}');
    content = content.replace(/https:\/\/www.atisamani.com\/product-category\/kids\//g, '{{CAT3_URL}}');

    // Body Sections
    content = content.replace(/<p class="has-medium-font-size">.*?<\/p>/, '<p class="has-medium-font-size">{{BODY_P1}}</p>');
    content = content.replace(/<h2 class="wp-block-heading alignwide">At <strong>Atisamani<\/strong>.*?<\/h2>/, '<h2 class="wp-block-heading alignwide">{{BODY_H1}}</h2>');
    content = content.replace(/<p>In the world of modern activewear.*?<\/p>/, '<p>{{BODY_P2}}</p>');
    
    // Chessboard
    content = content.replace(/<h2 class="wp-block-heading has-text-align-left has-large-font-size"><strong>360° Four-Way Stretch Technology<\/strong><\/h2>/, '<h2 class="wp-block-heading has-text-align-left has-large-font-size"><strong>{{CHESS_H}}</strong></h2>');
    content = content.replace(/<p style="margin-bottom:var\(--wp--preset--spacing--40\)">At the core of our.*?<\/p>/, '<p style="margin-bottom:var(--wp--preset--spacing--40)">{{CHESS_P}}</p>');
    
    // Benefits/Features
    content = content.replace(/Benefit<\/strong><\/h5>\n\n<!-- wp:paragraph.*?-->\n<p.*?>Enhanced mobility.*?<\/p>/s, 'Benefit</strong></h5>\n\n<!-- wp:paragraph -->\n<p>{{BENEFIT}}</p>');
    content = content.replace(/Feature<\/strong><\/h5>\n\n<!-- wp:paragraph.*?-->\n<p.*?>Stay dry and light.*?<\/p>/s, 'Feature</strong></h5>\n\n<!-- wp:paragraph -->\n<p>{{FEATURE}}</p>');

    // Standardize Shortcodes
    content = content.replace(/\[woo_product_slider id=".*?"\]/g, '[products limit="4" columns="4" orderby="date" order="DESC"]');

    // Cleanup URLs (will be replaced by article specific ones)
    content = content.replace(/background-color:#f5eac1/g, 'background-color:#ffffff'); // Ensure white background

    fs.writeFileSync('golden_template.html', content);
    console.log('[Done] Golden Template extracted to golden_template.html');
}

extractTemplate();
