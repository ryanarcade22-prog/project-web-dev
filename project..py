import csv
import json
import time
from collections import defaultdict
import requests

PIXABAY_API_KEY = "https://pixabay.com/api/"
INPUT_FILE = "products.json"
OUTPUT_CSV = "products_with_images.csv"
OUTPUT_JSON = "products_with_images.json"
ITEMS_PER_CATEGORY = 50

CATEGORY_FALLBACKS = {
    "Pots": "terracotta planter pot",
    "Keychains": "handmade keychain",
    "Small Statues": "indian brass statue",
    "Crates": "wooden storage crate",
    "Purses": "handmade clutch purse",
    "Candles": "scented jar candle",
    "Handbags": "handmade tote bag",
    "Clothes": "indian cotton kurti",
    "Hats": "woven sun hat",
    "Holders": "wooden desk organizer",
    "Frames": "wooden photo frame",
}


def search_pixabay(query: str, used_urls: set) -> str:
    """Queries Pixabay API and returns an unused image URL."""
    url = "https://pixabay.com/api/"
    params = {
        "key": PIXABAY_API_KEY,
        "q": query,
        "image_type": "photo",
        "per_page": 15,
    }

    try:
        response = requests.get(url, params=params, timeout=10)
        if response.status_code == 429:
            print("Rate limit hit. Pausing for 60 seconds...")
            time.sleep(60)
            response = requests.get(url, params=params, timeout=10)

        response.raise_for_status()
        hits = response.json().get("hits", [])

        for hit in hits:
            img_url = hit["webformatURL"]
            if img_url not in used_urls:
                used_urls.add(img_url)
                return img_url

        if hits:
            return hits[0]["webformatURL"]

    except requests.RequestException as e:
        print(f"API error for '{query}': {e}")

    return ""


def main():
    if PIXABAY_API_KEY == "YOUR_PIXABAY_API_KEY_HERE":
        print("Error: Please replace YOUR_PIXABAY_API_KEY_HERE with your actual Pixabay API key.")
        return

    with open(INPUT_FILE, "r", encoding="utf-8") as f:
        products = json.load(f)

    category_counts = defaultdict(int)
    selected_products = []
    for item in products:
        cat = item.get("category", "Uncategorized")
        if category_counts[cat] < ITEMS_PER_CATEGORY:
            selected_products.append(item)
            category_counts[cat] += 1

    print(f"Found {len(category_counts)} categories. Processing {len(selected_products)} total products...\n")
    used_urls = set()

    for idx, product in enumerate(selected_products, start=1):
        name = product["name"]
        category = product["category"]

        # 1. Try exact product name
        image_url = search_pixabay(name, used_urls)

        # 2. Fallback to last 2 words (e.g., "Terracotta Planter")
        if not image_url:
            short_query = " ".join(name.split()[-2:])
            image_url = search_pixabay(short_query, used_urls)

        # 3. Fallback to broad category term
        if not image_url:
            fallback_query = CATEGORY_FALLBACKS.get(category, category)
            image_url = search_pixabay(fallback_query, used_urls)

        product["image_url"] = image_url
        print(f"[{idx}/{len(selected_products)}] ({category}) {product['id']} - {name} -> {'OK' if image_url else 'MISSING'}")

        # 0.7s delay keeps requests safely under Pixabay's 100 req/min limit
        time.sleep(0.7)

    with open(OUTPUT_JSON, "w", encoding="utf-8") as f:
        json.dump(selected_products, f, indent=2, ensure_ascii=False)

    fieldnames = ["id", "category", "name", "description", "size", "suggested_price_inr", "image_url"]
    with open(OUTPUT_CSV, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(selected_products)

    print(f"\nDone! Saved {len(selected_products)} items to '{OUTPUT_CSV}' and '{OUTPUT_JSON}'.")


if __name__ == "__main__":
    main()