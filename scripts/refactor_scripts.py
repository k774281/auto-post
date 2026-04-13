import os

def refactor_python():
    filepath = 'd:/artis.com/auto-post/generate_and_publish.py'
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    mock_payload = '''# 2. Extract content generation logic from template
journalist_data = {
    "intro_subtitle": "The Ultimate Paradigm Shift: Eco-Conscious Functionality Meets High-End Avant-Garde Apparel",
    "intro_content": """The fashion world has reached a dramatic turning point in 2026, where environmental responsibility is no longer just an alternative—it is an absolute necessity. At the forefront of this revolution are Sustainable Techwear Jackets, garments that seamlessly merge weather-defying performance with meticulously calculated ecological footprints. Recent reports from global fashion authorities, including comprehensive analyses by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, emphasize a massive shift in urban consumer behavior. City dwellers are aggressively pivoting away from fast-fashion outerwear, demanding pieces that provide uncompromising utility, sophisticated visual presence, and a commitment to zero-waste philosophies. From Paris to Tokyo, the runways are reflecting an undeniable truth: the intersection of extreme weather gear and luxury streetwear is the defining aesthetic of this decade. Atis Amani has mastered this delicate balance, transforming recycled materials into highly technical, avant-garde outerwear staples.""",
    "h2_title_1": "Solving Urban Micro-Climates with Sustainable Techwear Jackets",
    "content_p2": """Navigating the concrete city grid exposes modern professionals to a barrage of fluctuating micro-climates. Exiting heavily air-conditioned transit stations into sudden, intense metropolitan downpours requires apparel that intuitively adapts to the wearer's environment. Traditional coats trap excessive heat or fail to repel sudden moisture, leading to profound discomfort. Sustainable Techwear Jackets overcome this through brilliant material engineering—utilizing non-toxic Durable Water Repellent (DWR) coatings and intelligent, breathable bio-synthetics. Every layer is meticulously crafted to expel moisture vapor while acting as an impenetrable shield against incoming wind and rain, allowing you to commute with absolute confidence and ease.<br><br>There is also an undeniable psychological component to adorning such sophisticated armor. Knowing that your garments have been engineered securely from post-consumer recycled marine plastics, yet retain a sharp, brutalist silhouette, is incredibly empowering. As the world pushes for profound climate solutions, investing in Sustainable Techwear Jackets serves as a tangible, wearable statement of purpose. It represents an intricate blend of survival instinct and elevated conscious living.<br><br>Furthermore, these garments employ modular intelligence. Hidden compartments, articulated gussets, and storm-sealed magnetic closures provide necessary tactical storage without disrupting the minimalist architectural lines. It's an impeccable fusion of utilitarian streetwear and high-fashion sensibility, a philosophy deeply woven into the DNA of the Atis Amani collections.""",
    "internal_link_text": "Shop the Visionary Atis Amani Outerwear Collection",
    "internal_link_url": "https://www.atisamani.com/shop/",
    "image_prompt_1": "https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop",
    "h2_title_2": "Atis Amani: Engineering Tomorrow's Everyday Arsenal",
    "image_prompt_2": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop",
    "image_caption_2": "Close-up showcasing the unparalleled raw texture and high-performance, eco-friendly fabric of our garments; built to effortlessly defy urban elements.",
    "product_benefit": "Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration entirely eliminates chafing, dramatically reduces unnecessary bulk, and guarantees uncompromised, fluid mobility.",
    "product_feature": "Equipped with ultra-durable, plant-based hydrophobic DWR coatings, articulated sleeve designs mapping natural joint contours, and industrial-grade storm-sealed zippers. Every single specification is rigorously built to withstand metropolitan squalls.",
    "image_prompt_3": "https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop",
    "h2_title_3": "A Radical Commitment to Avant-Garde Sustainability",
    "conclusion_content": """The global trajectory of menswear and high-performance apparel simply refuses to compromise between relentless utilitarian performance and the long-term well-being of the planet. As climatic conditions become more unpredictable, transitioning to wardrobe solutions that prioritize protective capabilities alongside environmental ethics will define the sharpest aesthetic minds of our generation. We invite you to aggressively upgrade your daily uniform with Atis Amani's revolutionary gear, ensuring you are functionally superior and philosophically aligned with the impending future. Delve deeper into our creative process and long-standing vision by visiting <a href="https://www.atisamani.com/about-atisamani/">About Us</a>. Make a defining choice for urban survivability and uncompromising style by securing your ultimate outer layer.<br><br>You can discover the full magnitude of our avant-garde engineering today. Elevate your layers and outsmart the elements. <a href="https://www.atisamani.com/product-category/mens/">Shop the Latest Men's Performance Apparel</a> now and embrace true mastery over the concrete jungle. Sustainable Techwear Jackets are not merely an apparel trend; they are your modernized daily armor designed to outlast, outshine, and completely redefine how you engage with your environment in 2026 and beyond."""
}

html_template = """'''

    new_content = content.replace('# 2. Prepare HTML Content\nhtml_content = """', mock_payload)
    new_content = new_content.replace('The Ultimate Paradigm Shift: Eco-Conscious Functionality Meets High-End Avant-Garde Apparel', '{{intro_subtitle}}')
    
    p1 = 'The fashion world has reached a dramatic turning point in 2026, where environmental responsibility is no longer just an alternative—it is an absolute necessity. At the forefront of this revolution are Sustainable Techwear Jackets, garments that seamlessly merge weather-defying performance with meticulously calculated ecological footprints. Recent reports from global fashion authorities, including comprehensive analyses by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, emphasize a massive shift in urban consumer behavior. City dwellers are aggressively pivoting away from fast-fashion outerwear, demanding pieces that provide uncompromising utility, sophisticated visual presence, and a commitment to zero-waste philosophies. From Paris to Tokyo, the runways are reflecting an undeniable truth: the intersection of extreme weather gear and luxury streetwear is the defining aesthetic of this decade. Atis Amani has mastered this delicate balance, transforming recycled materials into highly technical, avant-garde outerwear staples.'
    new_content = new_content.replace(p1, '{{intro_content}}')
    
    new_content = new_content.replace('Solving Urban Micro-Climates with Sustainable Techwear Jackets', '{{h2_title_1}}')
    
    p2_idx = new_content.find('<p class="has-text-align-center">Navigating the concrete city grid exposes')
    p2_end = new_content.find('collections.</p>', p2_idx) + len('collections.</p>')
    if p2_idx != -1 and p2_end != -1:
        new_content = new_content[:p2_idx] + '<p class="has-text-align-center">{{content_p2}}</p>' + new_content[p2_end:]

    new_content = new_content.replace('Shop the Visionary Atis Amani Outerwear Collection', '{{internal_link_text}}')
    new_content = new_content.replace('href="https://www.atisamani.com/shop/"', 'href="{{internal_link_url}}"')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop"', 'src="{{image_prompt_1}}"')
    new_content = new_content.replace("Atis Amani: Engineering Tomorrow's Everyday Arsenal", '{{h2_title_2}}')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop"', 'src="{{image_prompt_2}}"')
    new_content = new_content.replace('Close-up showcasing the unparalleled raw texture and high-performance, eco-friendly fabric of our garments; built to effortlessly defy urban elements.', '{{image_caption_2}}')
    new_content = new_content.replace('Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration entirely eliminates chafing, dramatically reduces unnecessary bulk, and guarantees uncompromised, fluid mobility.', '{{product_benefit}}')
    new_content = new_content.replace('Equipped with ultra-durable, plant-based hydrophobic DWR coatings, articulated sleeve designs mapping natural joint contours, and industrial-grade storm-sealed zippers. Every single specification is rigorously built to withstand metropolitan squalls.', '{{product_feature}}')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop"', 'src="{{image_prompt_3}}"')
    new_content = new_content.replace("A Radical Commitment to Avant-Garde Sustainability", "{{h2_title_3}}")

    p3_idx = new_content.find('<p>The global trajectory of menswear')
    p3_end = new_content.find('2026 and beyond.</p>', p3_idx) + len('2026 and beyond.</p>')
    if p3_idx != -1 and p3_end != -1:
        new_content = new_content[:p3_idx] + '<p>{{conclusion_content}}</p>' + new_content[p3_end:]

    inject_logic = """
for key, value in journalist_data.items():
    html_template = html_template.replace(f"{{{{{key}}}}}", value)

html_content = html_template
"""
    new_content = new_content.replace('payload = {\n    "title": seo_title,', inject_logic + '\n\npayload = {\n    "title": seo_title,')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("Python script updated.")

def refactor_js():
    filepath = 'd:/artis.com/auto-post/generate_and_publish_node.js'
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    js_mock = '''const journalist_data = {
    "intro_subtitle": "The Ultimate Paradigm Shift: Eco-Conscious Functionality Meets High-End Avant-Garde Apparel",
    "intro_content": `The fashion world has reached a dramatic turning point in 2026, where environmental responsibility is no longer just an alternative—it is an absolute necessity. At the forefront of this revolution are Sustainable Techwear Jackets, garments that seamlessly merge weather-defying performance with meticulously calculated ecological footprints. Recent reports from global fashion authorities, including comprehensive analyses by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://www.businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, emphasize a massive shift in urban consumer behavior. City dwellers are aggressively pivoting away from fast-fashion outerwear, demanding pieces that provide uncompromising utility, sophisticated visual presence, and a commitment to zero-waste philosophies. From Paris to Tokyo, the runways are reflecting an undeniable truth: the intersection of extreme weather gear and luxury streetwear is the defining aesthetic of this decade. Atis Amani has mastered this delicate balance, transforming recycled materials into highly technical, avant-garde outerwear staples.`,
    "h2_title_1": "Solving Urban Micro-Climates with Sustainable Techwear Jackets",
    "content_p2": `Navigating the concrete city grid exposes modern professionals to a barrage of fluctuating micro-climates. Exiting heavily air-conditioned transit stations into sudden, intense metropolitan downpours requires apparel that intuitively adapts to the wearer's environment. Traditional coats trap excessive heat or fail to repel sudden moisture, leading to profound discomfort. Sustainable Techwear Jackets overcome this through brilliant material engineering—utilizing non-toxic Durable Water Repellent (DWR) coatings and intelligent, breathable bio-synthetics. Every layer is meticulously crafted to expel moisture vapor while acting as an impenetrable shield against incoming wind and rain, allowing you to commute with absolute confidence and ease.<br><br>There is also an undeniable psychological component to adorning such sophisticated armor. Knowing that your garments have been engineered securely from post-consumer recycled marine plastics, yet retain a sharp, brutalist silhouette, is incredibly empowering. As the world pushes for profound climate solutions, investing in Sustainable Techwear Jackets serves as a tangible, wearable statement of purpose. It represents an intricate blend of survival instinct and elevated conscious living. The modern wardrobe requires pieces that act not just as clothing, but as multi-faceted environmental shields equipped for the unpredictable days ahead.<br><br>Furthermore, these garments employ modular intelligence. Hidden compartments, articulated gussets, and storm-sealed magnetic closures provide necessary tactical storage without disrupting the minimalist architectural lines. True techwear enthusiasts appreciate these invisible details, creating an impeccable fusion of utilitarian streetwear and high-fashion sensibility, a philosophy deeply woven into the DNA of the Atis Amani collections.`,
    "internal_link_text": "Shop the Visionary Atis Amani Outerwear Collection",
    "internal_link_url": "https://www.atisamani.com/product-category/mens/",
    "image_prompt_1": "https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop",
    "h2_title_2": "Atis Amani: Engineering Tomorrow's Everyday Arsenal",
    "image_prompt_2": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop",
    "image_caption_2": "Close-up showcasing the unparalleled raw texture and high-performance, eco-friendly fabric of our garments; built to effortlessly defy urban elements.",
    "product_benefit": "Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration entirely eliminates chafing, dramatically reduces unnecessary bulk, and guarantees uncompromised, fluid mobility.",
    "product_feature": "Equipped with ultra-durable, plant-based hydrophobic DWR coatings, articulated sleeve designs mapping natural joint contours, and industrial-grade storm-sealed zippers. Every single specification is rigorously built to withstand metropolitan squalls.",
    "image_prompt_3": "https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop",
    "h2_title_3": "A Radical Commitment to Avant-Garde Sustainability",
    "conclusion_content": `The global trajectory of menswear and high-performance apparel simply refuses to compromise between relentless utilitarian performance and the long-term well-being of the planet. As climatic conditions become more unpredictable, transitioning to wardrobe solutions that prioritize protective capabilities alongside environmental ethics will define the sharpest aesthetic minds of our generation. We invite you to aggressively upgrade your daily uniform with Atis Amani's revolutionary gear, ensuring you are functionally superior and philosophically aligned with the impending future. Delve deeper into our creative process and long-standing vision by visiting <a href="https://www.atisamani.com/about-atisamani/">About Us</a>. Make a defining choice for urban survivability and uncompromising style by securing your ultimate outer layer today.<br><br>You can discover the full magnitude of our avant-garde engineering right away. Elevate your layers and effortlessly outsmart the elements. <a href="https://www.atisamani.com/shop/">Shop the Latest Performance Apparel</a> now and embrace true mastery over the concrete jungle. Sustainable Techwear Jackets are not merely an apparel trend; they are your modernized daily armor explicitly designed to outlast, outshine, and completely redefine how you engage with your environment in 2026 and forever beyond.`
};

let html_template = `'''

    new_content = content.replace('let html_content = `', js_mock)
    new_content = new_content.replace('The Ultimate Paradigm Shift: Eco-Conscious Functionality Meets High-End Avant-Garde Apparel', '${journalist_data.intro_subtitle}')
    
    p1 = 'The fashion world has reached a dramatic turning point in 2026, where environmental responsibility is no longer just an alternative—it is an absolute necessity. At the forefront of this revolution are Sustainable Techwear Jackets, garments that seamlessly merge weather-defying performance with meticulously calculated ecological footprints. Recent reports from global fashion authorities, including comprehensive analyses by <a href="https://voguebusiness.com" rel="noopener Follow"><em>Vogue Business</em></a> and the <a href="https://www.businessoffashion.com" rel="noopener Follow"><em>Business of Fashion</em></a>, emphasize a massive shift in urban consumer behavior. City dwellers are aggressively pivoting away from fast-fashion outerwear, demanding pieces that provide uncompromising utility, sophisticated visual presence, and a commitment to zero-waste philosophies. From Paris to Tokyo, the runways are reflecting an undeniable truth: the intersection of extreme weather gear and luxury streetwear is the defining aesthetic of this decade. Atis Amani has mastered this delicate balance, transforming recycled materials into highly technical, avant-garde outerwear staples.'
    new_content = new_content.replace(p1, '${journalist_data.intro_content}')
    
    new_content = new_content.replace('Solving Urban Micro-Climates with Sustainable Techwear Jackets', '${journalist_data.h2_title_1}')
    
    p2_idx = new_content.find('<p class="has-text-align-center">Navigating the concrete city grid exposes')
    p2_end = new_content.find('collections.</p>', p2_idx) + len('collections.</p>')
    if p2_idx != -1 and p2_end != -1:
        new_content = new_content[:p2_idx] + '<p class="has-text-align-center">${journalist_data.content_p2}</p>' + new_content[p2_end:]

    new_content = new_content.replace('Shop the Visionary Atis Amani Outerwear Collection', '${journalist_data.internal_link_text}')
    new_content = new_content.replace('href="https://www.atisamani.com/product-category/mens/"', 'href="${journalist_data.internal_link_url}"')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1543854589-49eb3544d6db?q=80&w=1200&auto=format&fit=crop"', 'src="${journalist_data.image_prompt_1}"')
    new_content = new_content.replace("Atis Amani: Engineering Tomorrow's Everyday Arsenal", '${journalist_data.h2_title_2}')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop"', 'src="${journalist_data.image_prompt_2}"')
    new_content = new_content.replace('Close-up showcasing the unparalleled raw texture and high-performance, eco-friendly fabric of our garments; built to effortlessly defy urban elements.', '${journalist_data.image_caption_2}')
    new_content = new_content.replace('Atis Amani focuses relentlessly on eradicating the discomfort of heavily layered winter and transitional clothing. Our seamless architectural integration entirely eliminates chafing, dramatically reduces unnecessary bulk, and guarantees uncompromised, fluid mobility.', '${journalist_data.product_benefit}')
    new_content = new_content.replace('Equipped with ultra-durable, plant-based hydrophobic DWR coatings, articulated sleeve designs mapping natural joint contours, and industrial-grade storm-sealed zippers. Every single specification is rigorously built to withstand metropolitan squalls.', '${journalist_data.product_feature}')
    new_content = new_content.replace('src="https://images.unsplash.com/photo-1520975954732-57dd06d15b0b?q=80&w=1200&auto=format&fit=crop"', 'src="${journalist_data.image_prompt_3}"')
    new_content = new_content.replace("A Radical Commitment to Avant-Garde Sustainability", "${journalist_data.h2_title_3}")

    p3_idx = new_content.find('<p>The global trajectory of menswear')
    p3_end = new_content.find('forever beyond.</p>', p3_idx) + len('forever beyond.</p>')
    if p3_idx != -1 and p3_end != -1:
        new_content = new_content[:p3_idx] + '<p>${journalist_data.conclusion_content}</p>' + new_content[p3_end:]

    new_content = new_content.replace('content: html_content.trim(),', 'content: html_template.trim(),')

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print("JS script updated.")

refactor_python()
refactor_js()
