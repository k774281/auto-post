const fs = require('fs');

const templatePath = 'd:/artis.com/auto-post/h1From Studio to Street 3 Ways to S.txt';
const dataPath = 'd:/artis.com/auto-post/mock_data.json';
const outputPath = 'd:/artis.com/auto-post/atisamani_simulation.html';

const template = fs.readFileSync(templatePath, 'utf8');
const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

let html = template;

// 1. Title
html = html.replace(/<h1>.*?<\/h1>/, `<h1>${data.title}</h1>`);

// 2. Intro Paragraph
html = html.replace(/<p>Discover how to transition.*?<\/p>/, `<p>${data.intro}</p>`);

// 3. Category Triple (Atisamani path is already standard in template, no change needed for simulation)

// 4. Transition 1
html = html.replace(/<p class="has-medium-font-size">.*?<\/p>/s, `<p class="has-medium-font-size">${data.transition_1}</p>`);

// 5. Trend 1 Group
html = html.replace(/<p class="has-text-color" style="color:#000000;font-size:6vw;.*?>Layering Activewear<\/p>/, `<p class="has-text-color" style="color:#000000;font-size:6vw;font-style:normal;font-weight:700;letter-spacing:0px;line-height:0.9;text-decoration:none;text-transform:none">${data.trend_1_title}</p>`);

// Detailed paragraphs
let pIdx = 1;
html = html.replace(/<p class="has-text-color" style="color:#000000;font-size:17px">.*?<\/p>/g, (match) => {
    const val = data[`trend_1_detail_${pIdx}`];
    pIdx++;
    return val ? `<p class="has-text-color" style="color:#000000;font-size:17px">${val}</p>` : match;
});

// Image 1, 2, 3
html = html.replace(/<img src="https:\/\/www\.atisamani\.com\/wp-content\/uploads\/2026\/01\/imgi_353.*?width:666px">/, `<img src="${data.images[0].url}" alt="${data.images[0].alt}" class="wp-image-8561"/>`);
// (Wait, the template replacement logic is complex due to IDs and multiple tags).

// Simplified regex-based replacement for simulation purposes
// Replace All Images by index
let imgCount = 0;
html = html.replace(/<img (.*?) src="(.*?)" (.*?) \/>/g, (match, p1, p2, p3) => {
    // Skip category images (first 3)
    if (imgCount < 3) {
        imgCount++;
        return match;
    }
    const imgData = data.images[imgCount - 3];
    if (imgData) {
        let newImg = match.replace(/src=".*?"/, `src="${imgData.url}"`);
        newImg = newImg.replace(/alt=".*?"/, `alt="${imgData.alt}"`);
        imgCount++;
        return newImg;
    }
    imgCount++;
    return match;
});

// Replace Captions
let capCount = 0;
html = html.replace(/<figcaption class="wp-element-caption">.*?<\/figcaption>/g, (match) => {
    const cap = data.images[capCount + 2]?.caption; // Start from image 3 caption
    capCount++;
    return cap ? `<figcaption class="wp-element-caption">${cap}</figcaption>` : match;
});

// Trend 2 Title
html = html.replace(/<h2 class="wp-block-heading">Monochromatic Power<\/h2>/, `<h2 class="wp-block-heading">${data.trend_2_title}</h2>`);

// Shortcode Logic
// 1. Delete 7136
html = html.replace(/<!-- wp:shortcode -->\n\[woo_product_slider id="7136"\]\n<!-- \/wp:shortcode -->/, '');

// 2. Replace 9193
html = html.replace(/\[woo_product_slider id="9193"\]/, '[products limit="4" columns="1" orderby="date" order="DESC"]');

// Trend 3 Title
html = html.replace(/<h2 class="wp-block-heading">Advanced Moisture Management<\/h2>/, `<h2 class="wp-block-heading">${data.trend_3_title}</h2>`);

// Closing
html = html.replace(/<p>Your activewear is an extension.*?<\/p>/, `<p>${data.closing}</p>`);

fs.writeFileSync(outputPath, html);
console.log('Simulation HTML generated at ' + outputPath);
