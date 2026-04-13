const fs = require('fs');

async function assembleArticles() {
    const template = fs.readFileSync('h1From Studio to Street 3 Ways to S.txt', 'utf-8');
    const mapping = JSON.parse(fs.readFileSync('denim_media_mapping.json', 'utf-8'));

    // Category Slot Config for Art-Science
    const categories = [
        { name: 'NEW', url: 'https://art-science.shop/product-category/new/' },
        { name: 'ICECREAM', url: 'https://art-science.shop/product-category/icecream/' },
        { name: 'JAPAN', url: 'https://art-science.shop/product-category/japan/' }
    ];

    const articleData = [
        {
            id: 1,
            title: "Architectural Denim: The 2026 Sculptural Tailoring Revolution",
            intro: "Discover the evolution of denim from workwear to architectural art in 2026. We explore how 16oz raw denim and 3D-mapped construction are defining the new urban silhouette.",
            p1: "True style is found in the weight and structure of your garments. Mastering the art of Architectural Denim is the key to a sophisticated, high-performance wardrobe. In 2026, we lean into the blank slate of raw indigo, rejecting fast-fashion softness for sculptural rigidity.",
            p2: "Layering starts with structure. Play with proportions by pairing a rigid denim coat with angular shoulders over a minimalist base layer. This dialogue between the body and the fabric creates a gravity-defying form that stands the test of time.",
            p3: "The urban survivalist demands both durability and aesthetic precision. Our 16oz raw denim serves as a protective shell, integrated with technical gaps for fluid movement amidst the concrete jungle.",
            p4: "Your denim is an extension of your built environment. With Art-Science, you don’t have to choose between heritage and the future. Embrace the structure, and stay eternally beautiful.",
            images: {
                cat1: mapping.cat_new,
                cat2: mapping.cat_icecream,
                cat3: mapping.cat_japan,
                gallery1: mapping.a1_struct,
                gallery2: mapping.a1_street,
                kinetic: mapping.a1_fullbody,
                kids_detail: mapping.a1_stitch,
                cover_styling: mapping.a1_cover
            }
        },
        {
            id: 2,
            title: "2026 Denim Industry White Paper: The Return to Artisanal Rigidity",
            intro: "A deep dive into the 2026 high-end denim industry trends. We explore the revival of rigid fabrics, the technical scarcity of the Toyoda G3 loom, and the shift toward sustainable 'Decade-Wear'.",
            p1: "The global fashion market is undergoing a realignment. The 2026 Denim Industry is defined by a strategic return to the fundamentals: density, tension, and texture. Data indicates a 40% uptick in consumer interest for 'investment-grade' rigid textiles.",
            p2: "Technical mastery is the heart of the craft. The Toyoda G3 Loom, a vintage masterpiece, produces a 'slubby' and irregular surface that is remarkably personalized with wear. This artisanal scarcity is the new definition of luxury.",
            p3: "Sustainability is verified through the Digital Product Passport (DPP). Every pair of Art-Science denim carries a unique digital identity, ensuring transparency across the N-Tier Circularity Loop from cotton farm to retail.",
            p4: "Honoring the machine means respecting the long-term journey of the garment. The future of denim belongs to those who build for the next decade, merging industrial heritage with digital-aged transparency.",
            images: {
                cat1: mapping.a2_gears,
                cat2: mapping.a2_analytics,
                cat3: mapping.a2_lab,
                gallery1: mapping.a2_factory,
                gallery2: mapping.a2_office,
                kinetic: mapping.a2_shuttle,
                kids_detail: mapping.a2_rolls,
                cover_styling: mapping.a2_flatlay
            }
        },
        {
            id: 3,
            title: "The Denim Encyclopedia: From Selvedge and Dyeing to Modern Urban Cores",
            intro: "Master the technical DNA of high-quality denim. From the history of red selvedge and the Core-White dyeing process to styling Cleanfit and Urbancore for a life in constant flow.",
            p1: "To understand the Denim Encyclopedia is to appreciate the microscopic details of the weave. Selvedge denim, woven on shuttle looms at one-fifth the speed of modern machines, offers a clean, finished edge that defines Japanese textile heritage.",
            p2: "The science of blue relies on Core-White dyeing. By keeping the center of the yarn pure white, we create an 'Organic Patina' that remembers your life's journey through high-contrast fades and whiskers.",
            p3: "In 2026, the Denim Encyclopedia bridges the gap between Cleanfit minimalism and Urbancore functionalism. Whether you seek sharp silhouettes or tactical utility, artisanal denim is the ultimate urban shell.",
            p4: "Your activewear is an extension of your lifestyle. With Art-Science, you possess a garment that honors its ancient soul while executing a futuristic vision. Wear it hard, and tell your story through the threads.",
            images: {
                cat1: mapping.a3_dyeing,
                cat2: mapping.a3_cleanfit,
                cat3: mapping.a3_urbancore,
                gallery1: mapping.a3_fades,
                gallery2: mapping.a3_rivet,
                kinetic: mapping.a3_beltloop,
                kids_detail: mapping.a3_patch,
                cover_styling: mapping.a3_cover
            }
        }
    ];

    for (const art of articleData) {
        let html = template;

        // 1. Title & Intro
        html = html.replace(/<h1>.*?<\/h1>/, `<h1>${art.title}</h1>`);
        html = html.replace(/<p>Discover how to transition.*?<\/p>/, `<p>${art.intro}</p>`);

        // 2. Category Slots
        // Slot 1: WOMEN -> NEW
        html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>WOMEN<\/h4>/, `<h4 class="has-text-align-center">NEW</h4>`);
        html = html.replace(/https:\/\/www.atisamani.com\/product-category\/womens/g, categories[0].url);
        // Slot 2: MEN -> ICECREAM
        html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>MEN<\/h4>/, `<h4 class="has-text-align-center">ICECREAM</h4>`);
        html = html.replace(/https:\/\/www.atisamani.com\/product-category\/mens\//g, categories[1].url);
        // Slot 3: KID -> JAPAN
        html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>KID<\/h4>/, `<h4 class="has-text-align-center">JAPAN</h4>`);
        html = html.replace(/https:\/\/www.atisamani.com\/product-category\/kids\//g, categories[2].url);

        // EXTRA: Set Background to White
        html = html.replace(/background-color:#f5eac1/g, 'background-color:#ffffff');

        // Images for Categories
        // Find indices or use regex with global flag to be careful
        // Since the template has 3 covers at the top, I'll replace them in order
        const coverRegex = /<!-- wp:cover.*?-->.*?<div class="wp-block-cover.*?"><img.*?src="(.*?)".*?\/>/g;
        let coverCount = 0;
        html = html.replace(coverRegex, (match, src) => {
            coverCount++;
            if (coverCount === 1) return match.replace(src, art.images.cat1);
            if (coverCount === 2) return match.replace(src, art.images.cat2);
            if (coverCount === 3) return match.replace(src, art.images.cat3);
            if (coverCount === 4) return match.replace(src, art.images.cover_styling); // Cover Block at end
            return match;
        });
        
        // Final sanity check for cover JSON attribute
        html = html.replace(/"url":"https:\/\/www.atisamani.com\/.*?"/g, (match) => {
           // This is tricky, I'll just replace the URLs in the JSON strings too
           return match; // I'll do a global URL replacement later
        });

        // 3. Body Text
        html = html.replace(/<p class="has-medium-font-size">.*?<\/p>/s, `<p class="has-medium-font-size">${art.p1}</p>`);
        html = html.replace(/<p class="has-text-color".*?>Play with proportions.*?<\/p>/s, `<p class="has-text-color" style="color:#000000;font-size:17px">${art.p2}</p>`);
        html = html.replace(/<p class="has-text-color".*?>For a relaxed yet intentional look.*?<\/p>/s, `<p class="has-text-color" style="color:#000000;font-size:17px">${art.p3}</p>`);
        html = html.replace(/<p class="has-text-color".*?>Layering starts from the inside out.*?<\/p>/s, `<p class="has-text-color" style="color:#000000;font-size:17px">${art.p3.substring(0, 100)}...</p>`); // Repeating p3 for slot
        html = html.replace(/<p style="margin-bottom:var\(--wp--preset--spacing--40\)">Nothing says.*?<\/p>/s, `<p style="margin-bottom:var(--wp--preset--spacing--40)">${art.p4}</p>`);
        html = html.replace(/<p>Your activewear is an extension.*?<\/p>/s, `<p>${art.p4}</p>`);

        // 4. Body Images
        // Gallery slot 1
        html = html.replace(/<img src="https:\/\/www.atisamani.com\/wp-content\/uploads\/2026\/01\/imgi_353_Homepage-Desktop_d3125a51-0d74-4ca9-90b9-3a24e588253b-scaled-e1769485731459-666x1024.jpg"/, `src="${art.images.gallery1}"`);
        // Gallery slot 2
        html = html.replace(/<img src="https:\/\/www.atisamani.com\/wp-content\/uploads\/2026\/01\/imgi_349_Desktop_Final_Look07_0748_4x5_5618cc5e-12b4-42ca-9774-d80b3e70f78e-819x1024.jpg"/, `src="${art.images.gallery2}"`);
        // Kinetic slot
        html = html.replace(/<img src="https:\/\/www.atisamani.com\/wp-content\/uploads\/2026\/02\/at_b_04-1-1024x512.webp"/, `src="${art.images.kinetic}"`);
        // Kids/Full width detail slot
        html = html.replace(/<img src="https:\/\/www.atisamani.com\/wp-content\/uploads\/2026\/01\/imgi_364_Refresh1_Homepage_Desktop_1ee95cb3-1184-4874-88bb-de0f603bbc88-1024x512.jpg"/g, `src="${art.images.kids_detail}"`);

        // 5. Shortcodes
        html = html.replace(/\[woo_product_slider id="7136"\]/, `[products limit="4" columns="4" orderby="date" order="DESC"]`);
        html = html.replace(/\[woo_product_slider id="9193"\]/, `[products limit="4" columns="4" orderby="date" order="DESC"]`);

        // 6. Global cleanup
        html = html.replace(/Atisamani/g, 'Art-Science');
        html = html.replace(/atisamani.com/g, 'art-science.shop');

        fs.writeFileSync(`denim_article_eng_${art.id}.html`, html);
        console.log(`[Done] Article ${art.id} assembled.`);
    }
}

assembleArticles();
