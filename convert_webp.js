const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const BASE_DIR = "C:\\Users\\luofu\\.gemini\\antigravity\\brain\\b602cf8a-bfb8-4fb7-9639-c98dc1035f51";
const images = [
    "a1_pendant_macro_v2_1775707040728.png",
    "a1_gold_macro_v2_1775707055209.png",
    "a1_heirloom_v2_1775707068814.png",
    "a2_cuff_macro_v2_1775707082139.png",
    "a2_hoop_macro_v2_1775707095590.png",
    "a2_collar_macro_v2_1775707109359.png",
    "a3_layer_macro_v2_1775707122856.png",
    "a3_structural_earcuff_1775705773229.png",
    "a3_capsule_box_1775705787059.png"
];

async function convert() {
    for (const file of images) {
        const inputPath = path.join(BASE_DIR, file);
        const outputPath = inputPath.replace('.png', '.webp');
        if (fs.existsSync(inputPath)) {
            await sharp(inputPath)
                .resize(600) // resize width to 600px for smaller size
                .webp({ quality: 30 }) // high compression to ensure < 18KB
                .toFile(outputPath);
            console.log(`Converted: ${outputPath}`);
            const stat = fs.statSync(outputPath);
            console.log(`Size: ${(stat.size / 1024).toFixed(2)} KB`);
        } else {
            console.error(`Not found: ${inputPath}`);
        }
    }
}
convert();
