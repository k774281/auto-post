const fs = require('fs');

async function assembleTrial() {
    let template = fs.readFileSync('golden_template.html', 'utf-8');
    const mapping = JSON.parse(fs.readFileSync('denim_media_mapping.json', 'utf-8'));

    const data = {
        title: "Architectural Denim: The 2026 Sculptural Tailoring Revolution",
        intro: "Discover the evolution of denim from workwear to architectural art in 2026. We explore how 16oz raw denim and 3D-mapped construction are defining the new urban silhouette.",
        p1: "True style is found in the weight and structure of your garments. Mastering the art of Architectural Denim is the key to a sophisticated, high-performance wardrobe. In 2026, we lean into the blank slate of raw indigo, rejecting fast-fashion softness for sculptural rigidity.",
        p2: "Layering starts with structure. Play with proportions by pairing a rigid denim coat with angular shoulders over a minimalist base layer. This dialogue between the body and the fabric creates a gravity-defying form that stands the test of time.",
        p3: "The urban survivalist demands both durability and aesthetic precision. Our 16oz raw denim serves as a protective shell, integrated with technical gaps for fluid movement amidst the concrete jungle.",
        h1: "Architectural Rigid Structures",
        chess_h: "The 2026 Core Mechanics",
        benefit: "Enhanced structural integrity for ultra-high tension garments.",
        feature: "16oz Raw Indigo denim with 3D-mapped ventilation gaps.",
        cat1_name: "NEW",
        cat2_name: "ICECREAM",
        cat3_name: "JAPAN",
        cat1_url: "https://art-science.shop/product-category/new/",
        cat2_url: "https://art-science.shop/product-category/icecream/",
        cat3_url: "https://art-science.shop/product-category/japan/"
    };

    // Text Replacements
    template = template.replace(/{{INTRO}}/g, data.intro);
    template = template.replace(/{{BODY_P1}}/g, data.p1);
    template = template.replace(/{{BODY_H1}}/g, data.h1);
    template = template.replace(/{{BODY_P2}}/g, data.p2);
    template = template.replace(/{{CHESS_H}}/g, data.chess_h);
    template = template.replace(/{{CHESS_P}}/g, data.p3);
    template = template.replace(/{{BENEFIT}}/g, data.benefit);
    template = template.replace(/{{FEATURE}}/g, data.feature);
    template = template.replace(/{{CAT1_NAME}}/g, data.cat1_name);
    template = template.replace(/{{CAT2_NAME}}/g, data.cat2_name);
    template = template.replace(/{{CAT3_NAME}}/g, data.cat3_name);
    template = template.replace(/{{CAT1_URL}}/g, data.cat1_url);
    template = template.replace(/{{CAT2_URL}}/g, data.cat2_url);
    template = template.replace(/{{CAT3_URL}}/g, data.cat3_url);

    // Image Replacements
    // We need to replace URLs in order of appearance in the golden template
    // List of original URLs from 9152 to match against:
    const originalUrls = [
        "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_363_Refresh2_Homepage_Desktop_de40d577-aaac-4340-ba76-2e3037b8ad35-1024x512.jpg", // cat1
        "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_359_Yankees_Homepage-Refresh2_Desktop_9a4b6383-8383-48c7-bae9-3323be94940a-1024x512.jpg", // cat2
        "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_364_Refresh1_Homepage_Desktop_1ee95cb3-1184-4874-88bb-de0f603bbc88-1024x512.jpg", // cat3
        "https://www.atisamani.com/wp-content/uploads/2026/02/at_b_05-1.webp", // split image
        "https://www.atisamani.com/wp-content/uploads/2026/01/ol_b_02-1024x512.jpg", // full width image
        "https://www.atisamani.com/wp-content/uploads/2026/01/ol_b_03-1024x512.jpg", // chess left
        "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_349_Desktop_Final_Look07_0748_4x5_5618cc5e-12b4-42ca-9774-d80b3e70f78e-819x1024.jpg", // chess right (cover)
    ];

    const targetUrls = [
        mapping.cat_new,
        mapping.cat_icecream,
        mapping.cat_japan,
        mapping.a1_struct,
        mapping.a1_stitch,
        mapping.a1_street,
        mapping.a1_fullbody
    ];

    for (let i = 0; i < originalUrls.length; i++) {
        template = template.replace(new RegExp(originalUrls[i], 'g'), targetUrls[i]);
    }
    
    // Last cover at end (if not replaced above)
    template = template.replace(/https:\/\/www.atisamani.com\/wp-content\/uploads\/2026\/01\/imgi_349_Desktop_Final_Look07_0748_4x5_5618cc5e-12b4-42ca-9774-d80b3e70f78e-819x1024.jpg/g, mapping.a1_cover);

    // Global Brand Cleanup
    template = template.replace(/Atisamani/g, 'Art-Science');
    template = template.replace(/atisamani.com/g, 'art-science.shop');

    fs.writeFileSync('trial_2031_golden.html', template);
    console.log('[Done] Trial HTML assembled.');
}

assembleTrial();
