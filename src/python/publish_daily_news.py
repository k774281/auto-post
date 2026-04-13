import os
import requests
import json
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '..', '..', '.env'))

WP_SITE_URL = os.getenv("WP_SITE_URL")
WP_USERNAME = os.getenv("WP_USERNAME")
WP_APP_PASSWORD = os.getenv("WP_APP_PASSWORD")

if not WP_SITE_URL or not WP_USERNAME or not WP_APP_PASSWORD:
    print("Missing WordPress credentials in .env")
    exit(1)

auth = (WP_USERNAME, WP_APP_PASSWORD)

def upload_image_to_wp(filepath, filename):
    print(f"Uploading {filepath}...")
    headers = {
        'Content-Disposition': f'attachment; filename="{filename}"',
        'Content-Type': 'image/png'
    }
    with open(filepath, 'rb') as f:
        response = requests.post(f"{WP_SITE_URL}/wp-json/wp/v2/media", headers=headers, auth=auth, data=f)
    response.raise_for_status()
    res_data = response.json()
    print(f"Uploaded! ID: {res_data['id']}, URL: {res_data['source_url']}")
    return res_data['source_url']

images = [
    r"C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\techwear_runway_1773384173885.png",
    r"C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\fabric_texture_macro_1773384198523.png",
    r"C:\Users\luofu\.gemini\antigravity\brain\f83eb5de-2ec7-48ea-98f2-08938683e0a9\dynamic_techwear_1773384220657.png"
]

print("Uploading Images...")
img1_url = upload_image_to_wp(images[0], "techwear_runway.png")
img2_url = upload_image_to_wp(images[1], "fabric_texture_macro.png")
img3_url = upload_image_to_wp(images[2], "dynamic_techwear.png")

# Content Generation (Acting as Journalist & SEO Specialist)
focus_keyword = "Sustainable Techwear Jacket"
seo_title = "The Sustainable Techwear Jacket Revolution on the 2026 Runways"
meta_description = "Explore why the sustainable techwear jacket is dominating 2026 fashion trends, from high-end runways to Atis Amani's cutting-edge urban wardrobe collections."

html_content = f"""
<!-- wp:heading {{"level":3}} -->
<h3>Redefining Function: The Dawn of the Sustainable Techwear Jacket</h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>The <strong>{focus_keyword}</strong> is no longer just a niche subculture phenomenon; it has officially taken over the 2026 fashion runways. With prominent luxury houses and legendary designers leaning heavily into utilitarian designs, as recently reported by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and <a href="https://hypebeast.com" rel="noopener Follow"><em>Hypebeast</em></a>, the paradigm of modern dress has completely shifted. From Stone Island's custom tailored techwear pieces to the avant-garde functionality on display during the FW26 collections, the industry has universally declared that sustainability and high performance are intrinsically linked. This isn't just a trend—it's an evolution of urban mobility.</p>
<!-- /wp:paragraph -->

<!-- wp:image {{"align":"center","sizeSlug":"large"}} -->
<figure class="wp-block-image aligncenter size-large"><img src="{img1_url}" alt="{focus_keyword}"/></figure>
<!-- /wp:image -->

<!-- wp:heading {{"level":2}} -->
<h2>Why the {focus_keyword} is 2026's Must-Have</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>As city-dwellers increasingly demand clothing that can seamlessly transition from harsh weather commutes to sophisticated evening settings, the tailored approach to techwear solves a critical pain point. Gone are the days of stiff, unyielding outerwear. The new generation of the {focus_keyword} merges earth-conscious materials with an undeniably sleek silhouette. By incorporating advanced waterproofing and breathable membranes derived from recycled textiles, modern designers are proving that you don't have to sacrifice our planet to achieve peak performance. You can discover how these concepts translate to accessible streetwear when you <a href="https://www.atisamani.com/shop/">Shop the Visionary Collection</a>.</p>
<!-- /wp:paragraph -->

<!-- wp:heading {{"level":2}} -->
<h2>Atis Amani: Engineering the Perfect Urban Techwear Jacket</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Atis Amani has always been at the forefront of this intersection. While the runways propose the future, we deliver it directly to your wardrobe. Our devotion to functional athleisure means that every seam, pocket, and zipper is calculated to enhance your daily life. The fabric choice is paramount. We engineer our garments with a meticulous matte finish that doesn't scream 'outdoor gear', but rather whispers 'sophisticated urbanite'.</p>
<!-- /wp:paragraph -->

<!-- wp:image {{"align":"center","sizeSlug":"large"}} -->
<figure class="wp-block-image aligncenter size-large"><img src="{img2_url}" alt="Close up texture of the {focus_keyword}"/><figcaption class="wp-element-caption">The real-world application of sustainable, high-performance textiles.</figcaption></figure>
<!-- /wp:image -->

<!-- wp:paragraph -->
<p>But a <strong>{focus_keyword}</strong> requires more than just good fabric; it requires innovative construction. Traditional outerwear often feels bulky or restrictive. Atis Amani's revolutionary 360-degree stretch capability and seamless integration solve these age-old problems. Whether you're navigating a crowded subway or caught in an unexpected downpour, our garments move with you naturally, providing unparalleled comfort and unwavering protection.</p>
<!-- /wp:paragraph -->

<!-- wp:image {{"align":"center","sizeSlug":"large"}} -->
<figure class="wp-block-image aligncenter size-large"><img src="{img3_url}" alt="Model walking in Atis Amani {focus_keyword}"/><figcaption class="wp-element-caption">Experience the flawless blend of comfort and avant-garde aesthetics on the urban streets.</figcaption></figure>
<!-- /wp:image -->

<!-- wp:heading {{"level":2}} -->
<h2>The Future of Fashion is Functional</h2>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>As we advance further into the decade, the distinction between high fashion and functional sportswear will continue to dissolve. The <strong>{focus_keyword}</strong> represents the pinnacle of this synthesis. It is an investment in both your personal style and a more sustainable future. We invite you to be part of this movement. Elevate your everyday attire and embrace the new standard of modern wear. Learn more about our mission and design philosophy on our <a href="https://www.atisamani.com/about-us/">About Us</a> page, and step into the future of streetwear with Atis Amani.</p>
<!-- /wp:paragraph -->
"""

post_data = {
    "title": seo_title,
    "content": html_content,
    "status": "draft",
    "meta": {
        "rank_math_title": seo_title,
        "rank_math_description": meta_description,
        "rank_math_focus_keyword": focus_keyword
    }
}

print("Publishing Draft to WordPress...")
post_res = requests.post(f"{WP_SITE_URL}/wp-json/wp/v2/posts", json=post_data, auth=auth)
post_res.raise_for_status()

post_json = post_res.json()
print("Success!")
print(f"Draft Preview URL: {post_json.get('link')}?preview=true")

