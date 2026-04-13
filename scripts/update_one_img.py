import os
import requests
import base64

def load_env(path):
    env = {}
    with open(path, 'r', encoding='utf-8') as f:
        for line in f:
            if '=' in line and not line.strip().startswith('#'):
                k, v = line.strip().split('=', 1)
                env[k] = v
    return env

env = load_env('d:/artis.com/auto-post/.env')
wp_site_url = env.get('WP_SITE_URL')
wp_username = env.get('WP_USERNAME')
wp_app_password = env.get('WP_APP_PASSWORD')

auth_string = f"{wp_username}:{wp_app_password}"
auth_bytes = auth_string.encode('ascii')
base64_bytes = base64.b64encode(auth_bytes)
auth_header = "Basic " + base64_bytes.decode('ascii')
headers = {
    'Authorization': auth_header,
}

images_dir = r"d:\artis.com\Converter_035_files_6.5MB_to.imagesTool.com_1773217343439"

def process_sku(sku):
    # 1. get product
    url = f"{wp_site_url}/wp-json/wc/v3/products?sku={sku}"
    res = requests.get(url, headers=headers)
    if res.status_code != 200:
        print(f"Error getting {sku}: {res.text}")
        return
    products = res.json()
    if not products:
        print(f"No product found for SKU {sku}")
        return
    
    product_id = products[0]['id']
    print(f"Found {sku} with ID {product_id}")
    
    # 2. Upload image
    img_path = os.path.join(images_dir, f"{sku}.webp")
    if not os.path.exists(img_path):
        print(f"Image not found at {img_path}")
        return
        
    with open(img_path, 'rb') as f:
        img_data = f.read()
        
    media_url = f"{wp_site_url}/wp-json/wp/v2/media"
    media_headers = headers.copy()
    media_headers['Content-Disposition'] = f'attachment; filename="{sku}.webp"'
    media_headers['Content-Type'] = 'image/webp'
    
    print(f"Uploading {sku}.webp...")
    media_res = requests.post(media_url, headers=media_headers, data=img_data)
    if media_res.status_code != 201:
        print(f"Error uploading image for {sku}: {media_res.text}")
        return
        
    media_id = media_res.json()['id']
    print(f"Uploaded {sku}.webp as media ID {media_id}")
    
    # 3. Update product
    update_url = f"{wp_site_url}/wp-json/wc/v3/products/{product_id}"
    update_data = {
        "images": [
            {
                "id": media_id
            }
        ]
    }
    update_res = requests.put(update_url, headers=headers, json=update_data)
    if update_res.status_code == 200:
        print(f"Successfully updated product {sku}")
    else:
        print(f"Error updating product {sku}: {update_res.text}")

process_sku("P001")
