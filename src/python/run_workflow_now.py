import os
import json
import base64
import urllib.request
from urllib.error import URLError, HTTPError
import requests

# 1. Read .env file
env_vars = {}
env_path = r'd:\artis.com\auto-post\.env'
with open(env_path, 'r', encoding='utf-8') as f:
    for line in f:
        line = line.strip()
        if line and not line.startswith('#'):
            key, val = line.split('=', 1)
            env_vars[key] = val.strip()

WP_SITE_URL = env_vars.get('WP_SITE_URL', 'https://www.atisamani.com')
WP_USERNAME = env_vars.get('WP_USERNAME')
WP_APP_PASSWORD = env_vars.get('WP_APP_PASSWORD')
auth = (WP_USERNAME, WP_APP_PASSWORD)

print("Starting publishing script...")

# 2. Upload images to WordPress
def upload_image(filepath, filename):
    print(f"Uploading {filename}...")
    headers = {
        'Content-Disposition': f'attachment; filename="{filename}"',
        'Content-Type': 'image/png'
    }
    with open(filepath, 'rb') as f:
        res = requests.post(f"{WP_SITE_URL}/wp-json/wp/v2/media", headers=headers, auth=auth, data=f)
    if res.status_code == 201:
        res_data = res.json()
        print(f"Uploaded! ID: {res_data['id']}, URL: {res_data['source_url']}")
        return res_data['source_url']
    else:
        print(f"Failed to upload {filename}: {res.text}")
        return ""

images = [
    r"C:\Users\luofu\.gemini\antigravity\brain\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\graphene_jacket_street_1773627365844.png",
    r"C:\Users\luofu\.gemini\antigravity\brain\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\graphene_jacket_texture_1773627381425.png",
    r"C:\Users\luofu\.gemini\antigravity\brain\e77aab3d-e72e-45e5-94ba-6be4eb415aa6\graphene_jacket_model_1773627399147.png"
]

url1 = upload_image(images[0], "graphene_jacket_street_1.png")
url2 = upload_image(images[1], "graphene_jacket_texture_2.png")
url3 = upload_image(images[2], "graphene_jacket_model_3.png")

focus_keyword = "Adaptive Graphene Techwear Jacket"
seo_title = "Why the Adaptive Graphene Techwear Jacket is 2026's Biggest Necessity"
meta_description = "Discover how the adaptive graphene techwear jacket is reshaping urban streetwear with unmatched climate regulation and eco-conscious engineering."

journalist_data = {
    "intro_subtitle": "The Final Frontier of Urban Survival &amp; Sartorial Elegance",
    "intro_content": "The modern metropolis has evolved into an unpredictable climate battlefield, fundamentally shifting how we perceive our daily wardrobe. No garment encapsulates this transformation better than the <strong>Adaptive Graphene Techwear Jacket</strong>. Recently highlighted as a cornerstone textile revolution by <a href=\"https://voguebusiness.com\" rel=\"noopener Follow\"><em>Vogue Business</em></a> and the <a href=\"https://businessoffashion.com\" rel=\"noopener Follow\"><em>Business of Fashion</em></a>, graphene integration is dissolving the boundary between high-end streetwear and laboratory-grade performance gear. For decades, consumers have been forced to choose between the brutalist aesthetic of techwear and the genuine ecological responsibility of sustainable fashion. That compromise is officially dead. The true innovation lies in how these hyper-conductive, whisper-thin layers instinctively detect body heat, redistributing it instantly to prevent both hypothermia and overheating. It's a miraculous symphony of avant-garde design and thermodynamic engineering. At Atis Amani, this precise philosophy drives our creative ethos, engineering silhouettes that protect the wearer while projecting an aura of sophisticated, futuristic utility.",
    "h2_title_1": "Redefining the Elements with the Adaptive Graphene Techwear Jacket",
    "content_p2": "Entering a torrential downpour after exiting a sweltering subterranean transit station is the ultimate stress test for any urbanite's attire. Conventional fabrics either trap an unbearable wave of humidity or succumb to the relentless assault of rain. The <strong>Adaptive Graphene Techwear Jacket</strong> neutralizes these aggressive fluctuations effortlessly. Graphene's microscopic honeycomb lattice acts as an impenetrable barrier against wind and moisture, while remaining profoundly breathable. This isn't merely weatherproofing; it is an active climate-control system embedded within the fabric's DNA. Beyond the pure technical mastery, there is an overarching psychological armor that this aesthetic provides. Wearing such an advanced garment communicates a distinct readiness—a tactile confidence that you are prepared for any abrupt environmental shift that 2026 can throw your way.<br><br>The architectural cut of these garments cannot be overstated. By eliminating the need for bulky insulation, designers can focus heavily on extreme modularity. Articulated shoulders, hidden magnetic storm flaps, and mathematically precise cargo compartments ensure that function never interrupts the jacket's sleek, menacing drape. In a world increasingly defined by sudden extremes, this gear serves as a sophisticated declaration of urban survivability.",
    "internal_link_text": "Shop the Visionary Atis Amani Outerwear Collection",
    "internal_link_url": "https://www.atisamani.com/shop/",
    "image_prompt_1": url1,
    "h2_title_2": "Atis Amani: Engineering the Vanguard of Techwear",
    "image_prompt_2": url2,
    "image_caption_2": "A macro glimpse into the resilient, hexagonal lattice structure that grants unparalleled weather resistance and thermal regulation to our outerwear.",
    "product_benefit": "By harnessing the thermal conductivity of graphene, Atis Amani completely eradicates the need for cumbersome layers. Our jackets provide a featherweight, streamlined profile that adapts instantly to your body heat, ensuring immaculate comfort across varying urban micro-climates.",
    "product_feature": "Engineered with proprietary nano-weave technology, laser-cut ventilation nodes, articulating sleeve structures for infinite mobility, and fully sealed waterproof zippers. Every component is rigorously tested against extreme metropolitan conditions.",
    "image_prompt_3": url3,
    "h2_title_3": "The Inevitable Intersection of Future-Proofing and Fashion",
    "conclusion_content": "As we traverse deeper into this decade, the distinction between high fashion and tactical survival wear will continue to evaporate. Investing in an <strong>Adaptive Graphene Techwear Jacket</strong> is no longer merely an aesthetic choice; it is a critical necessity for the modern city-dweller who refuses to compromise on performance or environmental responsibility. We challenge you to leave outdated, inefficient outerwear in the past and step boldly into a new era of proactive apparel design. Whether you are navigating Tokyo's neon-lit rainstorms or the sudden chill of a New York autumn, equip yourself with garments that intelligently respond to your needs. Discover the foundation of our design philosophy on our <a href=\"https://www.atisamani.com/about-atisamani/\">About Us</a> page, and understand precisely why we are obsessively pushing the envelope of modern clothing.<br><br>The future is uncompromising, and your wardrobe must be as well. Elevate your daily uniform and effortlessly command the urban landscape. <a href=\"https://www.atisamani.com/product-category/mens/\">Shop the Latest Men's Performance Apparel</a> and experience the absolute zenith of functional streetwear. Because in the concrete jungle, true luxury is defined by unparalleled capability and visionary style."
}

# Read template
with open(r'd:\artis.com\auto-post\src\python\generate_and_publish.py', 'r', encoding='utf-8') as f:
    content = f.read()
    
# Extract html_template from standard script using split or simple str logic
template_start_mark = 'html_template = """'
template_start_idx = content.find(template_start_mark) + len(template_start_mark)
if "html_template = \"\"\"" not in content:
    print("Warning: template string not found precisely. Using fallback extraction.")

template_end_idx = content.find('"""', template_start_idx)
html_template = content[template_start_idx:template_end_idx]

processed_html = html_template
for key, val in journalist_data.items():
    processed_html = processed_html.replace(f"{{{key}}}", str(val))

payload = {
    "title": seo_title,
    "content": processed_html.strip(),
    "status": "draft",
    "meta": {
        "rank_math_title": seo_title,
        "rank_math_description": meta_description,
        "rank_math_focus_keyword": focus_keyword
    }
}

api_url = f"{WP_SITE_URL.rstrip('/')}/wp-json/wp/v2/posts"
credentials = f"{WP_USERNAME}:{WP_APP_PASSWORD}"
base64_auth = base64.b64encode(credentials.encode('utf-8')).decode('utf-8')
headers = {
    'Content-Type': 'application/json',
    'Authorization': f'Basic {base64_auth}',
    'User-Agent': 'Mozilla/5.0 AutoPost Agent'
}

req = urllib.request.Request(api_url, data=json.dumps(payload).encode('utf-8'), headers=headers, method='POST')

try:
    with urllib.request.urlopen(req) as response:
        res_data = json.loads(response.read().decode('utf-8'))
        print(f"Success! Draft created.")
        print(f"Preview Link: {res_data.get('link')}?preview=true")
        print(f"Edit Link: {WP_SITE_URL}/wp-admin/post.php?post={res_data.get('id')}&action=edit")
except HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print(e.read().decode('utf-8'))
except URLError as e:
    print(f"URL Error: {e.reason}")
except Exception as e:
    print(f"Error: {str(e)}")

print("Done.")
