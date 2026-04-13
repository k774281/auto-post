const fs = require('fs');
const path = require('path');

async function uploadMediaWithMetadata(WP_SITE_URL, authHeader, filePath, meta) {
    if (!fs.existsSync(filePath)) {
        console.error('File not found:', filePath);
        return null;
    }

    const fileName = path.basename(filePath);
    console.log(`[Media] Uploading: ${fileName}`);

    // Step 1: Upload the file
    const res = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/media`, {
        method: 'POST',
        headers: {
            'Content-Disposition': `attachment; filename="${fileName}"`,
            'Content-Type': 'image/png',
            'Authorization': authHeader
        },
        body: fs.readFileSync(filePath)
    });

    if (res.status !== 201) {
        console.error(`Upload failed for ${fileName}:`, await res.text());
        return null;
    }

    const data = await res.json();
    const mediaId = data.id;
    console.log(`[Media] Uploaded! ID: ${mediaId}`);

    // Step 2: Update Metadata (Alt Text, Caption, Description)
    console.log(`[Media] Updating metadata for ID ${mediaId}...`);
    const updateRes = await fetch(`${WP_SITE_URL}/wp-json/wp/v2/media/${mediaId}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': authHeader
        },
        body: JSON.stringify({
            alt_text: meta.alt_text || '',
            caption: meta.caption || '',
            description: meta.description || ''
        })
    });

    if (updateRes.status === 200) {
        console.log(`[Media] Metadata updated successfully!`);
        const updatedData = await updateRes.json();
        return updatedData.source_url;
    } else {
        console.error(`[Media] Metadata update failed:`, await updateRes.text());
        return data.source_url; // Return original URL even if meta fails
    }
}

module.exports = { uploadMediaWithMetadata };
