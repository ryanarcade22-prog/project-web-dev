// Shows linked photos under each category. Nothing is downloaded into your project.
(() => {
    const API_KEY = "PASTE_YOUR_PEXELS_API_KEY"; // free at pexels.com/api
    const PER_CATEGORY = 120;                    // any number from 100 to 160

    // [word to find in the category title, search phrase]. Order matters.
    const CATEGORIES = [
        [/key\s?chain/i, "handmade keychain"],
        [/hand\s?bag/i, "handmade handbag"],
        [/purse/i, "handmade purse wallet"],
        [/holder/i, "handmade holder craft"],
        [/frame/i, "photo frame"],
        [/hanging/i, "macrame wall hanging"],
        [/candle/i, "handmade candles"],
        [/statue/i, "handicraft statue"],
        [/pot/i, "clay pottery pots"],
        [/cloth/i, "handmade clothing"],
        [/hat/i, "handmade hat"]
    ];

    const title = document.getElementById("cat-title");
    const view = document.getElementById("cat-view");
    if (!title || !view) return;

    const box = document.createElement("div");
    const heading = document.createElement("h3");
    const note = document.createElement("p");
    const grid = document.createElement("div");
    const credit = document.createElement("p");
    note.className = "note";
    grid.className = "grid";
    credit.className = "tag";
    credit.innerHTML = '<a class="alink" href="https://www.pexels.com" target="_blank" rel="noopener">Photos provided by Pexels</a>';
    box.append(heading, note, grid, credit);
    view.append(box);

    const cache = new Map();
    let current = "";

    async function getPhotos(query) {
        if (cache.has(query)) return cache.get(query);
        const photos = [];
        for (let page = 1; photos.length < PER_CATEGORY && page <= 2; page++) {
            const url = "https://api.pexels.com/v1/search?per_page=80&page=" + page +
                "&query=" + encodeURIComponent(query);
            const res = await fetch(url, { headers: { Authorization: API_KEY } });
            if (!res.ok) throw new Error("Pexels error " + res.status);
            const data = await res.json();
            photos.push(...data.photos);
            if (!data.next_page) break;
        }
        const result = photos.slice(0, PER_CATEGORY);
        cache.set(query, result);
        return result;
    }

    function makeCard(photo) {
        const card = document.createElement("div");
        card.className = "card";
        const wrap = document.createElement("div");
        wrap.className = "pwrap";
        const img = document.createElement("img");
        img.className = "pimg";
        img.loading = "lazy";          // loads only when scrolled near
        img.src = photo.src.medium;    // the image link
        img.alt = photo.alt || "Craft photo";
        const by = document.createElement("a");
        by.className = "alink tag";
        by.href = photo.url;
        by.target = "_blank";
        by.rel = "noopener";
        by.textContent = "Photo by " + photo.photographer;
        wrap.append(img);
        card.append(wrap, by);
        return card;
    }

    async function show() {
        const match = CATEGORIES.find(([word]) => word.test(title.textContent));
        const query = match ? match[1] : "";
        if (query === current) return;
        current = query;
        box.hidden = !query;
        grid.replaceChildren();
        if (!query) return;

        heading.textContent = "Inspiration photos";
        note.textContent = "Loading photos…";
        try {
            const photos = await getPhotos(query);
            if (query !== current) return; // user already switched category
            grid.replaceChildren(...photos.map(makeCard));
            note.textContent = photos.length + " reference photos. These are not items for sale.";
        } catch (err) {
            if (query !== current) return;
            current = "";
            note.textContent = "Photos did not load. Check your API key and internet. " + err.message;
        }
    }

    new MutationObserver(show).observe(title, { childList: true, characterData: true, subtree: true });
    show();
})();
