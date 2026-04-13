const fs = require('fs');
const path = require('path');

const envContent = fs.readFileSync('../.env', 'utf-8');
const envConfig = envContent.split('\n').reduce((acc, line) => {
  const parts = line.split('=');
  if (parts.length > 1) {
    acc[parts[0].trim()] = parts.slice(1).join('=').trim();
  }
  return acc;
}, {});

const auth = Buffer.from(`${envConfig.WP_USERNAME}:${envConfig.WP_APP_PASSWORD}`).toString('base64');
const headers = {
    'Authorization': `Basic ${auth}`,
    'Accept': 'application/json'
};

const imagesDir = 'd:/artis.com/Converter_035_files_6.5MB_to.imagesTool.com_1773217343439';

async function processSku(sku) {
    // 1. Get product ID
    const url = `${envConfig.WP_SITE_URL}/wp-json/wc/v3/products?sku=${sku}`;
    const res = await fetch(url, { headers });
    const products = await res.json();
    if (!products || products.length === 0) {
        console.log(`No product found for SKU ${sku}`);
        return;
    }
    const productId = products[0].id;
    console.log(`Found ${sku} with ID ${productId}`);
    
    // 2. Upload image
    const imgPath = path.join(imagesDir, `${sku}.webp`);
    if (!fs.existsSync(imgPath)) {
        console.log(`Image not found at ${imgPath}`);
        return;
    }
    
    const mediaUrl = `${envConfig.WP_SITE_URL}/wp-json/wp/v2/media`;
    const imgData = fs.readFileSync(imgPath);
    
    console.log(`Uploading ${sku}.webp...`);
    const mediaHeaders = {
        ...headers,
        'Content-Disposition': `attachment; filename="${sku}.webp"`,
        'Content-Type': 'image/webp'
    };
    
    const mediaRes = await fetch(mediaUrl, {
        method: 'POST',
        headers: mediaHeaders,
        body: imgData
    });
    
    if (mediaRes.status !== 201) {
        console.log(`Error uploading image for ${sku}: ${mediaRes.status}`);
        const text = await mediaRes.text();
        console.log(text);
        return;
    }
    
    const mediaData = await mediaRes.json();
    const mediaId = mediaData.id;
    console.log(`Uploaded ${sku}.webp as media ID ${mediaId}`);
    
    // 3. Update product
    const updateUrl = `${envConfig.WP_SITE_URL}/wp-json/wc/v3/products/${productId}`;
    const updateRes = await fetch(updateUrl, {
        method: 'PUT',
        headers: {
            ...headers,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            images: [
                { id: mediaId },
                ...products[0].images.filter((img, i) => i !== 0) // keep other images if any, just replace first
            ]
        })
    });
    
    if (updateRes.status === 200) {
        console.log(`Successfully updated product ${sku}`);
    } else {
        console.log(`Error updating product ${sku}: ${updateRes.status}`);
        const txt = await updateRes.text();
        console.log(txt);
    }
}

async function start() {
    for (let i = 1; i <= 67; i++) {
        const sku = `P${i.toString().padStart(3, '0')}`;
        await processSku(sku);
    }
}

start().catch(console.error);
