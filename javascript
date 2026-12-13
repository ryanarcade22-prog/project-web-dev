/* ---------- 11,040 real-life products (920 per category) ---------- */
const IMG_DIR = 'images/';   // place real product photos under images/<category>/<file>.jpg
const IMG_EXT = '.jpg';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TINT = { pots: '#f3d9c4', statues: '#e6dccb', purses: '#f4d6dc', crates: '#e9d9b8', keychains: '#d9e8ef', candles: '#f8e7b9', handbags: '#e9d3ea', wall: '#d6e8d4', clothes: '#f1d9e6', hats: '#f5e2c0', holders: '#dde4ef', frames: '#e8dccd' };

// Map each product to a real-life image path (replace with your CDN or local folder paths)
function realProductImg(cat, idx, name) {
    const num = String(idx + 1).padStart(4, '0');
    return `${IMG_DIR}${cat}/${num}-${slug(name).slice(0, 36)}${IMG_EXT}`;
}

function imgFail(el) {
    el.onerror = null;
    el.src = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="' + (TINT[el.dataset.c] || '#fbe9c6') + '"/><path d="M80 60h40l-6 20c14 8 22 22 22 40 0 22-16 40-36 40s-36-18-36-40c0-18 8-32 22-40z" fill="#C9A23F" opacity=".5"/><text x="100" y="184" font-size="12" text-anchor="middle" fill="#5A2E12" font-family="sans-serif">Photo coming soon</text></svg>');
}
function thumb(p, cls = 'pimg') {
    return `<img class="${cls}" src="${esc(p.img)}" alt="${esc(p.name)}" data-c="${p.cat}" loading="lazy" onerror="imgFail(this)">`;
}

// Keep your first 26 IDs intact, then add small & medium real-life handicrafts across all 12 categories
const BASE_26 = [
    ["Clay Planter Pot", "pots", 399, "r"], ["Terracotta Vase", "pots", 299, "r"], ["Resin Keychain", "keychains", 359, "r"],
    ["Wooden Elephant Statue", "statues", 500, "r"], ["Small Wooden Crate", "crates", 400, "r"], ["Stone Buddha Statue", "statues", 3999, "r"],
    ["Scented Candle Set", "candles", 399, "r"], ["Wooden Photo Frame", "frames", 399, "r"], ["Embroidered Purse", "purses", 359, "r"],
    ["Mini Coin Purse", "purses", 199, "r"], ["Woven Basket Crate", "crates", 350, "r"], ["Rose Candle", "candles", 299, "r"],
    ["Handbag Tote", "handbags", 999, "r"], ["Crossbody Handbag", "handbags", 799, "r"], ["Macrame Wall Hanging", "wall", 450, "r"],
    ["Mirror Wall Hanging", "wall", 599, "r"], ["Hand-Embroidered Kurta", "clothes", 1299, "r"], ["Crochet Top", "clothes", 699, "r"],
    ["Crochet Sun Hat", "hats", 350, "r"], ["Knit Beanie", "hats", 250, "r"], ["Pen Holder", "holders", 199, "r"],
    ["Phone Stand Holder", "holders", 249, "r"], ["Bamboo Wall Frame", "frames", 399, "r"],
    ["3D Keychain Model", "keychains", 99, "3"], ["3D Candle Model", "candles", 79, "3"], ["3D Desk Organizer", "holders", 149, "3"]
];

const CRAFT_BASES = {
    pots: ["Terracotta Planter", "Ceramic Herb Pot", "Hand-Painted Succulent Pot", "Macrame Hanging Pot", "Blue Pottery Vase", "Jute Planter Pot", "Brass Desk Planter", "Mini Bonsai Bowl"],
    statues: ["Wooden Ganesha Idol", "Brass Nandi Figurine", "Terracotta Owl Statue", "Dokra Art Deer", "Marble Dust Buddha", "Carved Peacock Showpiece", "Wooden Horse Figurine", "Hand-Carved Monk Idol"],
    purses: ["Embroidered Sling Purse", "Beaded Clutch Purse", "Mirror Work Potli", "Jute Zip Pouch", "Kantha Stitch Coin Purse", "Banjara Wallet", "Velvet Festive Potli", "Handloom Card Pouch"],
    crates: ["Pinewood Gift Crate", "Bamboo Storage Crate", "Seagrass Basket Crate", "Rope-Handle Wooden Crate", "Spiced Tea Box Crate", "Jewellery Organizer Crate", "Slatted Herb Crate", "Painted Keepsake Crate"],
    keychains: ["Macrame Leaf Keychain", "Carved Wood Keychain", "Resin Floral Keychain", "Crochet Bear Keychain", "Tassel Boho Keychain", "Leather Loop Keychain", "Terracotta Charm Keychain", "Beaded Tassel Keychain"],
    candles: ["Soy Wax Jar Candle", "Floating Lotus Candle", "Pillar Wax Candle", "Lavender Aroma Candle", "Coconut Shell Candle", "Rose Pillar Candle", "Cinnamon Jar Candle", "Beeswax Votive Candle"],
    handbags: ["Jute Market Tote", "Macrame Shoulder Bag", "Patchwork Sling Bag", "Crochet Tote Bag", "Block Print Shopper", "Woven Cane Handbag", "Canvas Craft Tote", "Embroidered Crossbody Bag"],
    wall: ["Macrame Wall Tapestry", "Warli Art Wall Plate", "Bamboo Wind Chime", "Mandala Wall Hanging", "Woven Basket Wall Set", "Dream Catcher Decor", "Terracotta Wall Mask", "Mirror Craft Hanging"],
    clothes: ["Block Print Dupatta", "Kantha Stitch Scarf", "Handloom Cotton Stole", "Hand-Painted Scarf", "Embroidered Jacket", "Tie-Dye Cotton Shawl", "Khadi Wrap Stole", "Crochet Shrug"],
    hats: ["Woven Straw Sun Hat", "Crochet Bucket Hat", "Knit Winter Beanie", "Embroidered Topi", "Raffia Beach Hat", "Cotton Sun Cap", "Woolen Earflap Cap", "Hand-Knit Beret"],
    holders: ["Wooden Pen Stand", "Jute Desk Caddy", "Terracotta Incense Stand", "Wall Key Holder", "Bamboo Remote Holder", "Brass Diya Holder", "Cane Tissue Holder", "Clay Spoon Rest"],
    frames: ["Carved Wood Photo Frame", "Warli Painted Frame", "Seashell Beach Frame", "Bamboo Table Frame", "Hand-Painted Mini Frame", "Collage Craft Frame", "Beaded Border Frame", "Rustic Bark Frame"]
};

const STYLES = ["Hand-Painted", "Block Print", "Boho", "Rustic", "Festive", "Artisan", "Heritage", "Minimal"];
const PER_CAT = 920; // 12 categories * 920 = 11,040 real-life products

const P = BASE_26.map(([name, cat, price, t, customImg], id) => ({
    id, name, cat, price, real: t === 'r',
    icon: CATS.find(c => c[0] === cat)[2],
    img: customImg || realProductImg(cat, id, name)
}));

CATS.forEach(([cat, , icon]) => {
    const items = CRAFT_BASES[cat];
    for (let i = 0; i < PER_CAT; i++) {
        const base = items[i % items.length];
        const style = STYLES[Math.floor(i / items.length) % STYLES.length];
        const variant = Math.floor(i / (items.length * STYLES.length)) + 1;
        const name = `${style} ${base} #${variant}`;
        const price = 129 + ((i * 37 + cat.length * 19) % 1471); // ₹129–₹1,599 small/medium range
        const id = P.length;
        P.push({ id, name, cat, price, real: true, icon, img: realProductImg(cat, i, name) });
    }
});