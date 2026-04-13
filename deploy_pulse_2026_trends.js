const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function deployPulseTrends() {
    try {
        console.log("Starting deployment to Pulse & Co...");
        
        const WP_SITE_URL = 'https://pulsecos.com';
        const WP_USERNAME = 'pulsecos.com';
        const WP_APP_PASSWORD = 'dB1h 0w32 I4OT z3EL VMQM G4gF'; 
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        // 1. Array of articles mapped from NotebookLM insights
        const articleModels = [
            {
                id: 1,
                title: "Talismanic Pendants & Modern Heirlooms: 2026 Women's Jewelry Trend",
                focusKeyword: "Talismanic Jewelry 2026",
                metaDesc: "Discover the 2026 trend of Talismanic Jewelry and modern heirlooms. Learn how emotional narratives and lab-grown stones are redefining self-investment.",
                images: [
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a1_pendant_macro_v2_1775707040728.webp", alt: "Talismanic gold pendant macro", desc: "Macro photography of an elegant talismanic gold pendant necklace." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a1_gold_macro_v2_1775707055209.webp", alt: "Vintage-inspired 18k gold chain", desc: "Extreme close-up macro of an intricate vintage gold necklace." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a1_heirloom_v2_1775707068814.webp", alt: "Modern heirloom diamond ring", desc: "A beautifully crafted modern heirloom ring featuring an asymmetrical diamond." }
                ],
                intro: "In 2026, the global jewelry market is completing a massive shift from conspicuous status symbols to deep emotional narratives. Women are treating jewelry as personal armor and self-investment.",
                p1: "True self-investment is found in the objects we keep closest to our skin. Talismanic Jewelry in 2026 is defined by custom engravings, asymmetrical lab-grown stones, and deeply personal storytelling. It is no longer about the label, but the legacy.",
                h2_1: "Modern Heritage",
                p2: "Layering starts with structure. Play with proportions by combining a protective talisman over a dark tailored blazer. This dialogue between vulnerability and strength creates a gravity-defying form that stands the test of time.",
                h2_2: "Laboratory-Grown Brilliance",
                h2_3: "The 2026 Core Aesthetics",
                p3: "Our tests show that modern heirlooms provide psychological grounding. As the boundaries of the workplace blur, a carefully chosen pendant serves as an anchor.",
                benefit: "Provides personal psychological grounding in a fast-paced corporate environment.",
                feature: "Customizable 14K/18K solid gold pieces crafted for long-term emotional resonance.",
                h2_4: "Emotional Narratives",
                p4: "Your jewelry is an extension of your inner world. With Pulse & Co, you don't have to choose between luxury and personal meaning. Embrace your legacy, and stay eternally beautiful.",
                qa: {
                    q: "For women newly promoted to executive roles, how should one select Talismanic Jewelry that holds true self-investment value?",
                    aLead: "We recommend prioritizing a unique solid gold necklace featuring a micro lab-grown diamond.",
                    aDetail: "Based on our tests, we found that selecting pieces with asymmetrical contours or hand-engraved details best expresses personal narrative without appearing ostentatious. This necklace will serve as your psychological anchor during countless high-pressure meetings.",
                    aBullets: [
                        "Material: 18K solid gold is hypoallergenic and retains its value.",
                        "Stone: Opt for lab-grown diamonds for environmental sustainability and precision cuts.",
                        "Length: An 18-inch collarbone chain pairs perfectly with blazers."
                    ]
                }
            },
            {
                id: 2,
                title: "The Silver Renaissance: Fluid Metal & The 'Soft Armor' of the Workplace",
                focusKeyword: "Fluid Metal Jewelry",
                metaDesc: "Explore the 2026 Silver Renaissance. Fluid metal jewelry is becoming the ultimate soft armor for professionals, bringing sculptural elegance to modern aesthetics.",
                images: [
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a2_cuff_macro_v2_1775707082139.webp", alt: "Liquid-like silver cuff bracelet", desc: "Macro product shot of a thick, liquid-like silver cuff." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a2_hoop_macro_v2_1775707095590.webp", alt: "Sculptural silver hoop earrings", desc: "Close-up of sculptural silver hoop earrings with a melting design." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a2_collar_macro_v2_1775707109359.webp", alt: "Fluid silver collar necklace", desc: "A solid fluid silver collar necklace, minimalist sculptural design." }
                ],
                intro: "Silver is experiencing a monumental renaissance. Escaping the shadow of gold, fluid metal designs are capturing the market's imagination, creating a futuristic aesthetic described as 'Soft Armor'.",
                p1: "The modern professional demands adaptability. Fluid Metal Jewelry answers this call by mimicking organic, melting properties. This movement represents a break from stiff geometries, offering a visual representation of flexibility and resilience.",
                h2_1: "Sculptural Elegance",
                p2: "Technical mastery is the heart of the craft. Casting sterling silver into liquid-like forms requires immense heating and rapid-cooling techniques, resulting in pieces that reflect light like running water.",
                h2_2: "Liquid Silver Finishing",
                h2_3: "The Fluid Philosophy",
                p3: "Sustainability is verified through the longevity of these designs. A solid fluid cuff will not dent or tarnish easily. It is an enduring investment against fast-fashion trends.",
                benefit: "Acts as a sophisticated 'soft armor' balancing authority with approachability.",
                feature: "High-polish fluid casting techniques using recycled sterling silver.",
                h2_4: "Flowing Resilience",
                p4: "Honoring the metal means respecting its flow. The future of jewelry belongs to those who build for the next decade, merging organic artistry with professional readiness.",
                qa: {
                    q: "Is Fluid Metal jewelry suitable for everyday office attire?",
                    aLead: "Absolutely. It's the perfect choice for adding a professional aura without appearing overly aggressive.",
                    aDetail: "According to our tests, a streamlined, wide silver cuff or irregular earrings subtly neutralize the rigidity of a suit. This 'Soft Armor' style exudes composed and determined energy during negotiations.",
                    aBullets: [
                        "Fluid Wide Cuffs: Pair with a silk shirt with rolled-up sleeves.",
                        "Liquid Silver Hoops: Style with a clean, sharp low ponytail.",
                        "Minimalist Silver Collars: Wear directly over a crewneck or V-neck knit sweater."
                    ]
                }
            },
            {
                id: 3,
                title: "Wealth with Wit: Mastering the 2026 Capsule Jewelry Box",
                focusKeyword: "Capsule Jewelry Box",
                metaDesc: "Master the Wealth with Wit trend with a curated Capsule Jewelry Box. Learn the 1-2-3 layering method for effortless professional elegance.",
                images: [
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a3_layer_macro_v2_1775707122856.webp", alt: "Layered gold chains on bust", desc: "Three minimalist gold chains layered professionally on a white linen bust stand." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a3_structural_earcuff_1775705773229.webp", alt: "Structural gold ear cuff", desc: "Close-up macro of an architectural, structural gold ear-cuff." },
                    { path: "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51\\a3_capsule_box_1775705787059.webp", alt: "Capsule jewelry box", desc: "Still life photography of a pristine luxury Capsule Jewelry Box." }
                ],
                intro: "The era of the overflowing, disorganized jewelry drawer is over. Enter the era of 'Wealth with Wit', characterized by a highly curated, hyper-efficient Capsule Jewelry Box that does all the work for you.",
                p1: "To understand 'Wealth with Wit' is to appreciate intelligent consumption. A capsule collection doesn't limit your style; it eliminates decision fatigue. You need only a few strategic pieces to execute a flawless 1-2-3 layering method.",
                h2_1: "The 1-2-3 Layering Logic",
                p2: "The 1-2-3 logic relies on scale and contrast. Begin with a whisper-thin chain, add a textured mid-length anchor, and culminate with a bold geometric focal point. This creates effortless depth that appears painstakingly styled.",
                h2_2: "Effortless Curations",
                h2_3: "The Foundational Strategy",
                p3: "In 2026, the Capsule Jewelry Box bridges the gap between Cleanfit minimalism and high-society allure. Whether it's a structural ear-cuff or a heavy signet ring, each piece carries its own weight.",
                benefit: "Eliminates morning decision fatigue with universally transitioning accessories.",
                feature: "Essential curated layers starting with pure gold staples and geometric accents.",
                h2_4: "Strategic Consumption",
                p4: "Your collection is an extension of your lifestyle. With Pulse & Co, you possess objects that execute a futuristic vision of elegance. Build your capsule thoughtfully, and wear it effortlessly.",
                qa: {
                    q: "If I want to build my own Capsule Jewelry Box over the weekend, which three items should I buy?",
                    aLead: "The most precise investment portfolio is: a pair of medium geometric gold earrings, an 18-inch thick chain necklace, and a bold wide metal ring.",
                    aDetail: "In the past 10 projects, we discovered that interchanging these three core pieces covers up to 95% of day-to-night transitions (from morning business briefings to evening galas). This is the effortless intelligence at the core of 'Wealth with Wit'.",
                    aBullets: [
                        "Item 1: Geometric sculptural earrings that contour the face.",
                        "Item 2: A foundational thick necklace (like a Cuban chain) for solo wear or layering.",
                        "Item 3: A wide ring that single-handedly carries your hand presence without the need for bracelets."
                    ]
                }
            }
        ];

        // 2. Read HTML Template
        const templatePath = path.join(__dirname, 'trial_2031_golden.html');
        const templateStr = fs.readFileSync(templatePath, 'utf-8');

        for (const art of articleModels) {
            console.log(`\n--- Processing Article ${art.id} ---`);
            
            let uploadedUrls = [];
            for (const img of art.images) {
                const meta = { alt_text: img.alt, description: img.desc, caption: img.alt };
                const url = await uploadMediaWithMetadata(WP_SITE_URL, authHeader, img.path, meta);
                uploadedUrls.push(url);
            }

            let html = templateStr;

            // 4. Content Replacement
            html = html.replace(/<h1>.*?<\/h1>/, `<h1>${art.title}</h1>`);
            
            html = html.replace(/<p>Discover the evolution of denim from workwear to architectural art in 2026.*?<\/p>/, `<p>${art.intro}</p>`);

            html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>NEW<\/h4>/, `<h4 class="has-text-align-center">ENERGY</h4>`);
            html = html.replace(/https:\/\/art-science\.shop\/product-category\/new\//g, 'https://pulsecos.com/product-category/energy/');
            
            html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>ICECREAM<\/h4>/, `<h4 class="has-text-align-center">GADGETS</h4>`);
            html = html.replace(/https:\/\/art-science\.shop\/product-category\/icecream\//g, 'https://pulsecos.com/product-category/gadgets/');
            
            html = html.replace(/<h4 class="wp-block-heading has-text-align-center.*?>JAPAN<\/h4>/, `<h4 class="has-text-align-center">GAMING</h4>`);
            html = html.replace(/https:\/\/art-science\.shop\/product-category\/japan\//g, 'https://pulsecos.com/product-category/gaming/');
            
            html = html.replace(/background-color:#95989d/g, 'background-color:#ffffff');
            html = html.replace(/background-color:#3d4b4b/g, 'background-color:#ffffff');
            html = html.replace(/background-color:#7c87a3/g, 'background-color:#ffffff');

            const coverRegex = /<!-- wp:cover.*?-->.*?<div class="wp-block-cover.*?"><img.*?src="(.*?)".*?\/>/g;
            let coverCount = 0;
            html = html.replace(coverRegex, (match, src) => {
                coverCount++;
                if (coverCount === 1) return match.replace(src, "http://pulsecos.com/wp-content/uploads/2026/04/jewelry_titanium_ring_1775116488480.webp"); 
                if (coverCount === 2) return match.replace(src, "http://pulsecos.com/wp-content/uploads/2026/04/jewelry_sculptural_ring_1775029565159.jpg"); 
                if (coverCount === 3) return match.replace(src, "http://pulsecos.com/wp-content/uploads/2026/04/jewelry_lab_diamonds_1775029549227.jpg");
                if (coverCount === 4) return match.replace(src, uploadedUrls[0]); 
                if (coverCount === 5) return match.replace(src, uploadedUrls[1]); 
                return match;
            });

            html = html.replace(/https:\/\/art-science\.shop\/wp-content\/uploads\/2026\/04\/a1_structural_denim_folds_\d+\.jpg/g, uploadedUrls[2]);
            html = html.replace(/https:\/\/art-science\.shop\/wp-content\/uploads\/2026\/04\/a1_heavy_stitching_detail_\d+\.jpg/g, uploadedUrls[0]);

            html = html.replace(/<p class="has-medium-font-size">True style is found in the weight and structure of your garments.*?<\/p>/s, `<p class="has-medium-font-size">${art.p1}</p>`);
            
            html = html.replace(/<p>Read more：.*?<\/p>/gs, '');

            html = html.replace(/<figcaption class="wp-element-caption">The closest fabric to your skin.*?<\/figcaption>/s, `<figcaption class="wp-element-caption">Emotional storytelling crafted in precious metals</figcaption>`);
            html = html.replace(/<h2 class="wp-block-heading alignwide">Architectural Rigid Structures<\/h2>/, `<h2 class="wp-block-heading alignwide">${art.h2_1}</h2>`);
            html = html.replace(/<p>Layering starts with structure. Play with proportions by pairing a rigid denim coat with angular shoulders over a minimalist base layer.*?<\/p>/s, `<p>${art.p2}</p>`);
            
            html = html.replace(/<h2 class="wp-block-heading">360° Four-Way Stretch Technology<\/h2>/, `<h2 class="wp-block-heading">${art.h2_2}</h2>`);

            html = html.replace(/<h2 class="wp-block-heading has-text-align-left has-large-font-size"><strong>The 2026 Core Mechanics<\/strong><\/h2>/, `<h2 class="wp-block-heading has-text-align-left has-large-font-size"><strong>${art.h2_3}</strong></h2>`);
            html = html.replace(/<p style="margin-bottom:var\(--wp--preset--spacing--40\)">The urban survivalist demands both durability and aesthetic precision.*?<\/p>/s, `<p style="margin-bottom:var(--wp--preset--spacing--40)">${art.p3}</p>`);

            html = html.replace(/<p style="margin-top:25px;margin-right:0;margin-bottom:0;margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0">Enhanced mobility.*?<\/p>/s, `<p style="margin-top:25px;margin-right:0;margin-bottom:0;margin-left:0;padding-top:0;padding-right:0;padding-bottom:0;padding-left:0">${art.benefit}</p>`);
            html = html.replace(/<p style="margin-top:25px">Stay dry and light, even during the most grueling sessions.*?<\/p>/s, `<p style="margin-top:25px">${art.feature}</p>`);

            html = html.replace(/<h2 class="wp-block-heading">Advanced Moisture Management<\/h2>/, `<h2 class="wp-block-heading">${art.h2_4}</h2>`);
            html = html.replace(/<p>Sweat is the mark of hard work, but it shouldn't be a burden.*?<\/p>/s, `<p>${art.p4}</p>`);

            html = html.replace(/Atisamani/g, 'Pulse \\& Co');
            html = html.replace(/atisamani\\.com/g, 'pulsecos.com');
            html = html.replace(/Art-Science/g, 'Pulse \\& Co');
            html = html.replace(/art-science\\.shop/g, 'pulsecos.com');

            // 5. Append GEO Q&A Section + FAQ Schema
            const qaHtml = `\n<!-- wp:heading {"level":2} -->\n<h2 class="wp-block-heading">Frequently Asked Questions</h2>\n<!-- /wp:heading -->\n\n<!-- wp:paragraph -->\n<p><strong>Q: ${art.qa.q}</strong><br>A: ${art.qa.aLead} ${art.qa.aDetail}</p>\n<!-- /wp:paragraph -->\n\n<!-- wp:list -->\n<ul class="wp-block-list"><li>${art.qa.aBullets.join('</li><li>')}</li></ul>\n<!-- /wp:list -->\n\n<!-- wp:html -->\n<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "FAQPage",\n  "mainEntity": [{\n    "@type": "Question",\n    "name": "${art.qa.q}",\n    "acceptedAnswer": {\n      "@type": "Answer",\n      "text": "${art.qa.aLead} ${art.qa.aDetail}"\n    }\n  }]\n}\n</script>\n<!-- /wp:html -->\n`;
            
            html += qaHtml;

            // 6. Final Push Payload
            const payload = {
                title: art.title,
                content: html,
                status: 'draft',
                meta: {
                    rank_math_title: art.title,
                    rank_math_description: art.metaDesc,
                    rank_math_focus_keyword: art.focusKeyword
                }
            };

            console.log(`Uploading Post: ${art.title}...`);
            const postRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': authHeader
                },
                body: JSON.stringify(payload)
            });

            if (postRes.status === 201) {
                const data = await postRes.json();
                console.log(`Success! Draft ID: ${data.id}`);
                console.log(`Preview: ${data.link}`);
            } else {
                console.error(`Post Create Failed: ${postRes.status}`, await postRes.text());
            }
        }
    } catch(e) {
        console.error(e);
    }
}
deployPulseTrends();
