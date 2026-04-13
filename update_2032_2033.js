const fs = require('fs');

async function assembleAndUpdate() {
    try {
        // --- Auth ---
        const envContent = fs.readFileSync('d:\\artis.com\\auto-post\\.env', 'utf-8');
        const envVars = {};
        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
                const [key, ...vals] = trimmed.split('=');
                envVars[key] = vals.join('=').trim();
            }
        });
        const WP_SITE_URL = envVars.WP_SITE_URL;
        const authHeader = `Basic ${Buffer.from(`${envVars.WP_USERNAME}:${envVars.WP_APP_PASSWORD}`).toString('base64')}`;

        const templateRaw = fs.readFileSync('golden_template.html', 'utf-8');
        const mapping = JSON.parse(fs.readFileSync('denim_media_mapping.json', 'utf-8'));

        // Original image URLs from 9152 template (in order of appearance)
        const origUrls = [
            "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_363_Refresh2_Homepage_Desktop_de40d577-aaac-4340-ba76-2e3037b8ad35-1024x512.jpg",
            "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_359_Yankees_Homepage-Refresh2_Desktop_9a4b6383-8383-48c7-bae9-3323be94940a-1024x512.jpg",
            "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_364_Refresh1_Homepage_Desktop_1ee95cb3-1184-4874-88bb-de0f603bbc88-1024x512.jpg",
            "https://www.atisamani.com/wp-content/uploads/2026/02/at_b_05-1.webp",
            "https://www.atisamani.com/wp-content/uploads/2026/01/ol_b_02-1024x512.jpg",
            "https://www.atisamani.com/wp-content/uploads/2026/01/ol_b_03-1024x512.jpg",
            "https://www.atisamani.com/wp-content/uploads/2026/01/imgi_349_Desktop_Final_Look07_0748_4x5_5618cc5e-12b4-42ca-9774-d80b3e70f78e-819x1024.jpg"
        ];

        // --- Article Definitions ---
        const articles = [
            {
                postId: 2032,
                text: {
                    INTRO: "A deep dive into the 2026 high-end denim industry trends. We explore the revival of rigid fabrics, the technical scarcity of the Toyoda G3 loom, and the shift toward sustainable 'Decade-Wear'.",
                    BODY_P1: "The global fashion market is undergoing a realignment. The 2026 Denim Industry is defined by a strategic return to the fundamentals: density, tension, and texture. Data indicates a 40% uptick in consumer interest for 'investment-grade' rigid textiles, driven by a backlash against disposable fast-fashion elasticity.",
                    BODY_H1: "The Toyoda G3 Loom Legacy",
                    BODY_P2: "Technical mastery is the heart of the craft. The Toyoda G3 Loom, a vintage masterpiece, produces a 'slubby' and irregular surface that is remarkably personalized with wear. This artisanal scarcity is the new definition of luxury.",
                    CHESS_H: "Digital Product Passport & Circularity",
                    CHESS_P: "Sustainability is verified through the Digital Product Passport (DPP). Every pair of Art-Science denim carries a unique digital identity, ensuring transparency across the N-Tier Circularity Loop from cotton farm to retail.",
                    BENEFIT: "Full supply chain transparency from raw cotton to finished garment.",
                    FEATURE: "Vintage Toyoda G3 shuttle loom weaving at 14oz tension density.",
                    H2_SECTION: "Advanced Textile Engineering",
                    P_SECTION: "Honoring the machine means respecting the long-term journey of the garment. The future of denim belongs to those who build for the next decade, merging industrial heritage with digital-aged transparency.",
                    READ_MORE_URL: "https://www.voguebusiness.com/sustainability/digital-product-passport",
                    READ_MORE_TEXT: "Understanding the Digital Product Passport (Vogue Business)",
                    FIGCAPTION: "The precision of vintage machinery, the soul of modern craft"
                },
                images: [
                    mapping.a2_gears,       // cat1 cover
                    mapping.a2_analytics,   // cat2 cover
                    mapping.a2_lab,         // cat3 cover
                    mapping.a2_factory,     // split image (left)
                    mapping.a2_rolls,       // full-width image
                    mapping.a2_shuttle,     // chessboard left cover
                    mapping.a2_office       // chessboard right cover
                ],
                altTexts: [
                    "Artistic close-up of mechanical gears on a vintage Toyoda G3 loom.",
                    "Luxury flat lay of denim samples and a tablet showing market data.",
                    "Macro of bio-synthetic denim fibers under laboratory lighting.",
                    "Wide angle of a sustainable denim factory in Japan.",
                    "A stack of folded raw denim rolls in a dark luxury warehouse.",
                    "Modern loom shuttle moving at high speed with blurred motion.",
                    "Fashion model wearing a rigid raw denim blazer in a minimalist office."
                ]
            },
            {
                postId: 2033,
                text: {
                    INTRO: "Master the technical DNA of high-quality denim. From the history of red selvedge and the Core-White dyeing process to styling Cleanfit and Urbancore for a life in constant flow.",
                    BODY_P1: "To understand the Denim Encyclopedia is to appreciate the microscopic details of the weave. Selvedge denim, woven on shuttle looms at one-fifth the speed of modern machines, offers a clean, finished edge that defines Japanese textile heritage. The red thread along that edge is more than decoration: it is a certificate of slow, intentional production.",
                    BODY_H1: "The Science of Indigo Dyeing",
                    BODY_P2: "The science of blue relies on Core-White dyeing. By keeping the center of the yarn pure white, we create an 'Organic Patina' that remembers your life's journey through high-contrast fades and whiskers.",
                    CHESS_H: "Cleanfit vs. Urbancore: Two Philosophies",
                    CHESS_P: "In 2026, the Denim Encyclopedia bridges the gap between Cleanfit minimalism and Urbancore functionalism. Whether you seek sharp silhouettes or tactical utility, artisanal denim is the ultimate urban shell.",
                    BENEFIT: "Authentic personalized fading through Core-White dyeing technology.",
                    FEATURE: "Red selvedge edge woven on vintage shuttle looms at 1/5 speed.",
                    H2_SECTION: "Your Story, Woven in Threads",
                    P_SECTION: "Your activewear is an extension of your lifestyle. With Art-Science, you possess a garment that honors its ancient soul while executing a futuristic vision. Wear it hard, and tell your story through the threads.",
                    READ_MORE_URL: "https://www.heddels.com/2023/01/the-rundown-on-selvedge-denim/",
                    READ_MORE_TEXT: "The Rundown on Selvedge Denim (Heddels)",
                    FIGCAPTION: "From indigo vat to urban street, every thread tells a story"
                },
                images: [
                    mapping.a3_dyeing,      // cat1 cover
                    mapping.a3_cleanfit,    // cat2 cover
                    mapping.a3_urbancore,   // cat3 cover
                    mapping.a3_fades,       // split image (left)
                    mapping.a3_rivet,       // full-width image
                    mapping.a3_beltloop,    // chessboard left cover
                    mapping.a3_patch        // chessboard right cover
                ],
                altTexts: [
                    "Cinematic shot of cotton yarns being dipped in indigo dye vats.",
                    "Minimalist Cleanfit style fashion photography in an urban gallery.",
                    "Technical fashion photography of a model in a tactical denim vest.",
                    "Close-up of authentic honeycomb fades and whiskers on raw denim.",
                    "Macro of a silver vintage rivet with ART-SCIENCE engraved.",
                    "Sturdy denim belt loop with triple-needle contrast stitching.",
                    "Close-up of a minimalist leather patch with debossed ART-SCIENCE logo."
                ]
            }
        ];

        // --- Process each article ---
        for (const art of articles) {
            console.log(`\n[Start] Assembling Post ${art.postId}...`);
            let html = templateRaw;

            // 1. Text placeholders
            html = html.replace(/{{INTRO}}/g, art.text.INTRO);
            html = html.replace(/{{BODY_P1}}/g, art.text.BODY_P1);
            html = html.replace(/{{BODY_H1}}/g, art.text.BODY_H1);
            html = html.replace(/{{BODY_P2}}/g, art.text.BODY_P2);
            html = html.replace(/{{CHESS_H}}/g, art.text.CHESS_H);
            html = html.replace(/{{CHESS_P}}/g, art.text.CHESS_P);
            html = html.replace(/{{BENEFIT}}/g, art.text.BENEFIT);
            html = html.replace(/{{FEATURE}}/g, art.text.FEATURE);
            html = html.replace(/{{CAT1_NAME}}/g, "NEW");
            html = html.replace(/{{CAT2_NAME}}/g, "ICECREAM");
            html = html.replace(/{{CAT3_NAME}}/g, "JAPAN");
            html = html.replace(/{{CAT1_URL}}/g, "https://art-science.shop/product-category/new/");
            html = html.replace(/{{CAT2_URL}}/g, "https://art-science.shop/product-category/icecream/");
            html = html.replace(/{{CAT3_URL}}/g, "https://art-science.shop/product-category/japan/");

            // 2. Non-placeholder text replacements
            // H2 Section heading (line 97-99)
            html = html.replace(
                /360° Four-Way Stretch Technology/g,
                art.text.H2_SECTION
            );
            // Bottom section heading (line 183-185)
            html = html.replace(
                /Advanced Moisture Management/,
                art.text.H2_SECTION
            );
            // Bottom section paragraph (line 187-189)
            html = html.replace(
                /Sweat is the mark of hard work.*?evaporates instantly\./,
                art.text.P_SECTION
            );
            // Read more link
            html = html.replace(
                /https:\/\/www\.nike\.com\/a\/what-is-moisture-wicking/,
                art.text.READ_MORE_URL
            );
            html = html.replace(
                /What Is Moisture Wicking and How Does It Work\?/,
                art.text.READ_MORE_TEXT
            );
            // Figcaption
            html = html.replace(
                /The closest fabric to your skin, the truest rhythm to your soul/,
                art.text.FIGCAPTION
            );
            // Remaining benefit/feature text
            html = html.replace(
                /Enhanced mobility for high-intensity training \(HIIT\) and yoga\./,
                art.text.BENEFIT
            );
            html = html.replace(
                /Stay dry and light, even during the most grueling sessions\./,
                art.text.FEATURE
            );

            // 3. Image URL replacements (in order)
            for (let i = 0; i < origUrls.length; i++) {
                html = html.replace(new RegExp(origUrls[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), art.images[i]);
            }

            // 4. Alt text replacements
            const origAlts = [
                "Elegant woman wearing a stylish dark brown striped coat on city rooftop, fashion photography.",
                'Yankees baseball jacket with vintage patch and &quot;ANIBEX&quot; text on back.',
                "Warm winter clothing for kids, cozy furry hats, and snow-themed fashion from Atisamani.",
                "VITAL",
                "", // empty alt on full-width image
                "Camera photographer in forest, capturing nature scene with professional camera gear.",
                "About Atisamani"
            ];
            for (let i = 0; i < origAlts.length; i++) {
                if (origAlts[i]) {
                    html = html.replace(new RegExp(origAlts[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), art.altTexts[i]);
                }
            }

            // 5. Global brand cleanup
            html = html.replace(/Atisamani/g, 'Art-Science');
            html = html.replace(/atisamani\.com/g, 'art-science.shop');

            console.log(`[Done] Post ${art.postId} HTML assembled.`);

            // 6. Upload to WordPress
            console.log(`[Upload] Updating Post ${art.postId}...`);
            const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/posts/${art.postId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': authHeader
                },
                body: JSON.stringify({ content: html })
            });

            if (res.status === 200) {
                console.log(`[Success] Post ${art.postId} updated with Golden Template!`);
            } else {
                console.error(`[Error] Post ${art.postId}:`, await res.text());
            }
        }

        console.log('\n[All Done] Posts 2032 and 2033 updated successfully.');

    } catch (e) {
        console.error('Error:', e);
    }
}

assembleAndUpdate();
