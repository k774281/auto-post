const fs = require('fs');
const path = require('path');
const { uploadMediaWithMetadata } = require('./publish_utils');

async function uploadDenimMediaV2() {
    try {
        const envPath = 'd:\\artis.com\\auto-post\\.env';
        const envContent = fs.readFileSync(envPath, 'utf-8');
        const envVars = {};
        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (trimmed && !trimmed.startsWith('#')) {
                const [key, ...vals] = trimmed.split('=');
                envVars[key] = vals.join('=').trim();
            }
        });

        const WP_SITE_URL = envVars.WP_SITE_URL || 'https://art-science.shop/';
        const { WP_USERNAME, WP_APP_PASSWORD } = envVars;
        const authHeader = `Basic ${Buffer.from(`${WP_USERNAME}:${WP_APP_PASSWORD}`).toString('base64')}`;

        const metaMapping = JSON.parse(fs.readFileSync('denim_image_meta.json', 'utf-8'));

        const images = [
            // Article 1 & Base Categories
            { name: 'cat_new', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\cat_new_denim_1775628921771.png' },
            { name: 'cat_icecream', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\cat_icecream_denim_1775628936658.png' },
            { name: 'cat_japan', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\cat_japan_heritage_1775628952335.png' },
            { name: 'a1_cover', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a1_architectural_cover_1775628973186.png' },
            { name: 'a1_struct', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a1_structural_denim_folds_1775628990386.png' },
            { name: 'a1_street', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a1_urban_sculpture_styling_1775629012949.png' },
            { name: 'a1_stitch', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a1_heavy_stitching_detail_1775629032543.png' },
            { name: 'a1_fullbody', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a1_structural_model_fullbody_1775629050712.png' },
            
            // Article 2
            { name: 'a2_gears', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_toyoda_g3_gears_1775629070253.png' },
            { name: 'a2_analytics', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_industry_analytics_samples_1775629083788.png' },
            { name: 'a2_lab', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_bio_denim_lab_1775629109175.png' },
            { name: 'a2_factory', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_sustainable_factory_japan_1775629126672.png' },
            { name: 'a2_office', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_rigid_office_lifestyle_1775629143328.png' },
            { name: 'a2_shuttle', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_loom_shuttle_motion_1775635330624.png' },
            { name: 'a2_rolls', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_denim_rolls_warehouse_1775635347623.png' },
            { name: 'a2_flatlay', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a2_textile_design_flatlay_1775635362384.png' },

            // Article 3
            { name: 'a3_cover', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_red_selvedge_macro_1775635162094.png' },
            { name: 'a3_dyeing', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_indigo_dyeing_v2_1775635208129.png' },
            { name: 'a3_cleanfit', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_cleanfit_styling_v2_1775635225614.png' },
            { name: 'a3_urbancore', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_urbancore_technical_v2_1775635245046.png' },
            { name: 'a3_fades', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_honeycomb_fades_v2_1775635261740.png' },
            { name: 'a3_rivet', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_rivet_detail_artscience_1775635278728.png' },
            { name: 'a3_beltloop', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_belt_loop_technical_1775635294575.png' },
            { name: 'a3_patch', path: 'C:\\Users\\luofu\\.gemini\\antigravity\\brain\\758fc8ee-18de-4ed2-9e10-e9242b029b5c\\a3_leather_patch_detail_1775635314810.png' }
        ];

        const results = {};

        for (const img of images) {
            const meta = metaMapping[img.name] || {};
            const url = await uploadMediaWithMetadata(WP_SITE_URL, authHeader, img.path, meta);
            if (url) {
                results[img.name] = url;
            }
        }

        fs.writeFileSync('denim_media_mapping.json', JSON.stringify(results, null, 2));
        console.log('[Done] Media mapping with metadata saved to denim_media_mapping.json');

    } catch (e) {
        console.error('Upload Error:', e);
    }
}

uploadDenimMediaV2();
