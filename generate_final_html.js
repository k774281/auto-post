const fs = require('fs');

async function compile() {
    const data = JSON.parse(fs.readFileSync('atisamani_2026_sports_tech_report.json', 'utf-8'));
    let html = fs.readFileSync('golden_template.html', 'utf-8');

    // Replace based on mapping
    html = html.replace('{{INTRO}}', data.intro_subtitle + '<br>' + data.intro_content);
    
    html = html.replace('{{CAT1_NAME}}', 'WOMENS');
    html = html.replace('{{CAT2_NAME}}', 'MENS');
    html = html.replace('{{CAT3_NAME}}', 'KIDS');
    
    html = html.replace('{{CAT1_URL}}', 'https://www.atisamani.com/product-category/womens');
    html = html.replace('{{CAT2_URL}}', 'https://www.atisamani.com/product-category/mens');
    html = html.replace('{{CAT3_URL}}', 'https://www.atisamani.com/product-category/kids');
    
    html = html.replace('{{BODY_P1}}', data.h2_title_1);
    html = html.replace('{{BODY_H1}}', data.h2_title_2);
    html = html.replace('{{BODY_P2}}', data.content_p2);
    
    html = html.replace('{{CHESS_H}}', '智慧器械與服飾共振');
    html = html.replace('{{CHESS_P}}', data.internal_link_text);
    
    html = html.replace('{{BENEFIT}}', data.product_benefit);
    html = html.replace('{{FEATURE}}', data.product_feature);
    
    // Append Conclusion (Table & Q&A) to the very end before the last spacer if possible, or just append it
    html += `\n<!-- wp:spacer {"height":"50px"} -->\n<div style="height:50px" aria-hidden="true" class="wp-block-spacer"></div>\n<!-- /wp:spacer -->\n\n` + data.conclusion_content;

    fs.writeFileSync('final_sports_tech.html', html);
    console.log('[Done] final_sports_tech.html generated.');
}

compile();
