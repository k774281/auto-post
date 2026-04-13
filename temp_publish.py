import os
import requests
import json
import base64
import sys

try:
    # Configuration
    env_path = r'd:\artis.com\auto-post\.env'
    env_vars = {}
    with open(env_path, 'r', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#'):
                parts = line.split('=', 1)
                if len(parts) == 2:
                    env_vars[parts[0]] = parts[1].strip()

    WP_SITE_URL = env_vars.get('WP_SITE_URL', 'https://www.atisamani.com')
    WP_USERNAME = env_vars.get('WP_USERNAME')
    WP_APP_PASSWORD = env_vars.get('WP_APP_PASSWORD')
    auth = (WP_USERNAME, WP_APP_PASSWORD)

    if not WP_USERNAME or not WP_APP_PASSWORD:
        print("Error: Missing WordPress credentials in .env")
        sys.exit(1)

    # Image paths from generation
    images = [
        r"C:\Users\luofu\.gemini\antigravity\brain\ff75af5f-0719-45d8-9617-f613db5cabcb\techwear_shell_tokyo_street_1773736405891.png",
        r"C:\Users\luofu\.gemini\antigravity\brain\ff75af5f-0719-45d8-9617-f613db5cabcb\techwear_fabric_macro_dpp_1773736428258.png",
        r"C:\Users\luofu\.gemini\antigravity\brain\ff75af5f-0719-45d8-9617-f613db5cabcb\techwear_resilience_rooftop_1773736447770.png"
    ]

    def upload_image(filepath):
        if not os.path.exists(filepath):
            print(f"Error: File not found {filepath}")
            return ""
        filename = os.path.basename(filepath)
        print(f"Uploading {filename}...")
        headers = {
            'Content-Disposition': f'attachment; filename="{filename}"',
            'Content-Type': 'image/png'
        }
        with open(filepath, 'rb') as f:
            res = requests.post(f"{WP_SITE_URL}/wp-json/wp/v2/media", headers=headers, auth=auth, data=f)
        if res.status_code == 201:
            res_data = res.json()
            print(f"Uploaded! URL: {res_data['source_url']}")
            return res_data['source_url']
        else:
            print(f"Failed to upload {filename}: Status {res.status_code}, Body: {res.text}")
            return ""

    # Step 1: Upload images
    url1 = upload_image(images[0])
    url2 = upload_image(images[1])
    url3 = upload_image(images[2])

    if not url1 or not url2 or not url3:
        print("Warning: Some images failed to upload. Using placeholders for testing if necessary.")

    # Step 2: Read HTML content and replace placeholders
    content_path = r'd:\artis.com\auto-post\draft_content.html'
    if not os.path.exists(content_path):
        print(f"Error: Content file not found {content_path}")
        sys.exit(1)

    with open(content_path, 'r', encoding='utf-8') as f:
        html_content = f.read()

    html_content = html_content.replace("{image_prompt_1}", url1 or "https://via.placeholder.com/800x400?text=Image+1")
    html_content = html_content.replace("{image_prompt_2}", url2 or "https://via.placeholder.com/800x400?text=Image+2")
    html_content = html_content.replace("{image_prompt_3}", url3 or "https://via.placeholder.com/800x400?text=Image+3")

    # Step 3: Publish Draft
    focus_keyword = "AIO-Recommended sustainable techwear shell"
    seo_title = "Why the AIO-Recommended Sustainable Techwear Shell is 2026's Strategic Must-Have"
    meta_description = "Discover Atis Amani's AIO-recommended sustainable techwear shell with verified Digital Product Passport (DPP) and advanced algorithmic ventilation for urban resilience."

    payload = {
        "title": seo_title,
        "content": html_content.strip(),
        "status": "draft",
        "meta": {
            "rank_math_title": seo_title,
            "rank_math_description": meta_description,
            "rank_math_focus_keyword": focus_keyword
        }
    }

    print("Publishing Draft...")
    res = requests.post(f"{WP_SITE_URL}/wp-json/wp/v2/posts", json=payload, auth=auth)
    if res.status_code == 201:
        res_data = res.json()
        print(f"Success! ID: {res_data['id']}")
        print(f"Preview: {res_data['link']}?preview=true")
        print(f"Edit Link: {WP_SITE_URL}/wp-admin/post.php?post={res_data['id']}&action=edit")
    else:
        print(f"Failed to publish draft: Status {res.status_code}, Body: {res.text}")

except Exception as e:
    print(f"An unexpected error occurred: {str(e)}")
    import traceback
    traceback.print_exc()
    sys.exit(1)
