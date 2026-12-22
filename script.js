const WA_NO = "6281234567890";

// Foto kategori (bukan kopi) + fallback berjenjang agar tidak broken
const CATEGORY_PHOTOS = {
  "Rice Bowl": [
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
  ],
  "Noodles": [
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=800&q=80"
  ],
  "Dimsum & Bites": [
    "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80"
  ],
  "Gelato": [
    "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80"
  ],
  "Tea Bar": [
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80"
  ],
  "Bundles": [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80"
  ]
};

function makeFallbackSvg(label, cat) {
  const bg = cat === "Noodles" ? "#4c251d" : cat === "Gelato" ? "#2b5245" : "#234236";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="480" viewBox="0 0 800 480"><rect width="800" height="480" fill="${bg}"/><text x="56" y="245" fill="#ffffff" font-family="Georgia,serif" font-size="40">${label.replace(/[<>&"]/g, "")}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const PROMOS = {
  HEMAT10: { type: "pct", value: 0.1, label: "Diskon 10%" },
  DAPUR5K: { type: "flat", value: 5000, label: "Potongan Rp 5.000" }
};

// 72 Menu (12 item x 6 kategori) + flag veg
const catalogs = {
  "Rice Bowl": [
    ["Charred Miso Chicken", 38000, 1, 560, 0, "Ayam panggang glasir miso, nasi pulen, edamame, dan acar lobak."],
    ["Crispy Salmon Mentai", 46000, 0, 610, 0, "Salmon renyah dengan saus mentai bakar dan taburan nori."],
    ["Smoky Beef Bulgogi Bowl", 48000, 1, 640, 0, "Irisan sapi panggang bawang putih, telur onsen, dan wijen."],
    ["Honey Garlic Karaage", 36000, 1, 590, 0, "Ayam goreng renyah berbalut madu bawang dan daun bawang."],
    ["Tofu Teriyaki Glaze", 32000, 0, 470, 1, "Tahu panggang saus teriyaki, brokoli rebus, dan biji wijen."],
    ["Sambal Matah Duck Rice", 49000, 3, 660, 0, "Bebek suwir gurih dengan sambal matah serai segar."],
    ["Butter Soy Gyudon", 45000, 0, 630, 0, "Daging sapi tipis rebus kaldu dashi dan mentega bawang."],
    ["Sichuan Pepper Chicken", 39000, 3, 575, 0, "Ayam tumis merica sichuan aromatik dengan cabai kering."],
    ["Crispy Ebi Furai Bowl", 42000, 0, 580, 0, "Udang balut panko renyah, saus tartar yuzu, dan kubis iris."],
    ["Black Pepper Wagyu Cube", 54000, 2, 690, 0, "Potongan daging lada hitam, jamur kancing, dan nasi hangat."],
    ["Kimchi Spam Fried Bowl", 37000, 2, 615, 0, "Nasi tumis kimchi fermentasi dengan daging olahan panggang."],
    ["Lemongrass Grilled Dory", 35000, 1, 510, 0, "Ikan dori panggang serai dengan sambal kecap rawit."]
  ],
  "Noodles": [
    ["Chili Oil Wonton Noodle", 34000, 3, 540, 0, "Mi kenyal dengan pangsit udang-ayam dan minyak cabai sangrai."],
    ["Truffle Mushroom Ramen", 39000, 0, 560, 1, "Kuah jamur gurih pekat, telur ajitsuke, dan jamur shimeji."],
    ["Spicy Sesame Dan Dan", 38000, 3, 600, 0, "Mi saus wijen pedas, daging cincang, dan sawi pakcoy."],
    ["Roasted Duck Dry Noodle", 44000, 1, 620, 0, "Mi kering kecap asin aged dengan irisan bebek panggang."],
    ["Garlic Scallion Oil Mi", 31000, 1, 490, 1, "Mi klasik minyak daun bawang harum, sederhana dan mengenyangkan."],
    ["Tom Yum Seafood Noodle", 43000, 3, 530, 0, "Kuah asam pedas rempah Thailand dengan udang dan cumi."],
    ["Shoyu Chicken Ramen", 37000, 0, 520, 0, "Kaldu kecap jepang jernih, ayam chashu, dan rebung."],
    ["Curry Laksa Noodle", 41000, 2, 650, 0, "Kuah kari santan rempah dengan tahu pong dan tauge."],
    ["XO Sauce Prawn Noodle", 47000, 2, 595, 0, "Tumisan udang saus XO gurih laut di atas mi telur."],
    ["Mala Beef Dry Noodle", 45000, 3, 635, 0, "Sensasi kebas-pedas mala dengan irisan sapi empuk."],
    ["Sesame Cold Soba", 33000, 0, 440, 1, "Mi soba dingin dengan saus kacang wijen dan mentimun."],
    ["Char Siu Egg Noodle", 40000, 1, 585, 0, "Mi telur kenyal dengan daging panggang madu merah."]
  ],
  "Dimsum & Bites": [
    ["Siomay Udang Kukus (4 pcs)", 24000, 1, 290, 0, "Siomay padat daging udang dan ayam dengan cocolan chili oil."],
    ["Hakau Transparan (4 pcs)", 27000, 0, 260, 0, "Kulit tipis kenyal berisi udang utuh cincang."],
    ["Gyoza Panggang (5 pcs)", 26000, 1, 330, 0, "Bagian bawah garing keemasan dengan isian sayur dan ayam."],
    ["Lumpia Kulit Tahu Goreng", 23000, 1, 340, 1, "Renyah di luar dengan saus asam manis wijen."],
    ["Ceker Dimsum Lada Hitam", 22000, 2, 310, 0, "Empuk berempah saus lada hitam kental."],
    ["Bakpao Telur Asin Lumer", 25000, 0, 360, 1, "Isian kuning telur asin manis-gurih yang hangat."],
    ["Tahu Cabai Garam", 21000, 3, 300, 1, "Potongan tahu renyah ditumis bawang putih dan cabai."],
    ["Jamur Enoki Crispy", 20000, 2, 270, 1, "Camilan renyah ringan untuk teman makan berkuah."],
    ["Spring Roll Sayur Yuzu", 21000, 0, 250, 1, "Gulungan sayur segar dengan cocolan jeruk yuzu."],
    ["Chicken Popcorn Nori", 25000, 1, 370, 0, "Potongan ayam bite-size dengan taburan rumput laut."],
    ["Pangsit Goreng Keju", 23000, 0, 350, 1, "Pangsit renyah dengan isian keju gurih."],
    ["Edamame Garam Laut", 18000, 0, 190, 1, "Kacang edamame kukus hangat dengan taburan sea salt."]
  ],
  "Gelato": [
    ["Yuzu Sorbet Gelato", 24000, 0, 170, 1, "Segar, asam-manis jeruk yuzu, ringan di tenggorokan."],
    ["Roasted Sesame Gelato", 26000, 0, 240, 1, "Wijen hitam sangrai dengan tekstur padat lembut."],
    ["Pistachio Bronte Gelato", 32000, 0, 265, 1, "Kacang pistachio panggang dengan aroma khas."],
    ["Dark Cacao 75% Gelato", 27000, 0, 250, 1, "Cokelat hitam pekat tanpa rasa kemanisan berlebih."],
    ["Oolong Milk Tea Gelato", 25000, 0, 220, 1, "Infusi teh oolong panggang dalam susu segar."],
    ["Strawberry Basil Sorbet", 24000, 0, 165, 1, "Stroberi segar dengan sentuhan daun kemangi manis."],
    ["Salted Caramel Crunch", 27000, 0, 275, 1, "Karamel gosong berpadu sedikit garam laut dan biskuit."],
    ["Coconut Pandan Gelato", 24000, 0, 230, 1, "Santan harum daun pandan asli."],
    ["Mango Chili Sorbet", 25000, 1, 180, 1, "Mangga harum manis dengan hint cabai lembut."],
    ["Hojicha Latte Gelato", 26000, 0, 225, 1, "Teh hijau sangrai Jepang yang hangat di akhir rasa."],
    ["Earl Grey Citrus Gelato", 25000, 0, 215, 1, "Aroma bergamot teh earl grey dan kulit jeruk."],
    ["Stracciatella Mint Gelato", 26000, 0, 245, 1, "Susu mint segar dengan serpihan cokelat renyah."]
  ],
  "Tea Bar": [
    ["Jasmine Peach Cold Brew", 21000, 0, 95, 1, "Seduhan dingin teh melati dengan infusi buah persik."],
    ["Lemongrass Ginger Cooler", 22000, 0, 80, 1, "Serai, jahe muda, dan perasan jeruk nipis dingin."],
    ["Yuzu Honey Sparkling", 25000, 0, 120, 1, "Soda ringan dengan perasan yuzu dan madu hutan."],
    ["Roasted Hojicha Milk", 24000, 0, 160, 1, "Teh sangrai dingin dengan susu pasteurisasi."],
    ["Lychee Rose Oolong", 23000, 0, 115, 1, "Teh oolong wangi mawar dengan buah leci."],
    ["Osmanthus Pear Tea", 23000, 0, 105, 1, "Teh bunga osmanthus lembut dengan pir segar."],
    ["Matcha Coconut Cloud", 28000, 0, 195, 1, "Matcha di atas air kelapa dingin yang menyegarkan."],
    ["Tamarind Mint Tonic", 20000, 0, 90, 1, "Asam jawa modern dengan daun mint segar."],
    ["Black Tea Lemon Fizz", 19000, 0, 85, 1, "Teh hitam pekat dengan lemon segar dan soda."],
    ["Chrysanthemum Goji Brew", 21000, 0, 75, 1, "Teh krisan hangat atau dingin dengan goji berry."],
    ["Passionfruit Green Tea", 22000, 0, 110, 1, "Teh hijau dengan markisa asam-manis."],
    ["Cinnamon Apple Infusion", 23000, 0, 100, 1, "Potongan apel dan kayu manis seduh perlahan."]
  ],
  "Bundles": [
    ["Lunch Duo Bowl + Tea", 69000, 1, 820, 0, "2 Rice Bowl pilihan + 2 Tea Bar dingin, hemat Rp 10.000."],
    ["Noodle Night For Two", 76000, 2, 910, 0, "2 Noodles + 1 Dimsum + 2 Cold Tea."],
    ["Gelato Trio Tasting", 68000, 0, 620, 1, "3 cup gelato pilihan dalam satu box berpendingin."],
    ["Tim Kantor Box (5 Pax)", 195000, 1, 3100, 0, "5 Rice Bowl + 5 Tea Bar, siap antar untuk rapat."],
    ["Dimsum Feast (16 pcs)", 89000, 1, 1150, 0, "Campuran siomay, hakau, gyoza, dan lumpia."],
    ["Weekend Family Set", 245000, 2, 3800, 0, "3 Bowl + 2 Noodle + 2 Gelato + 4 Tea Bar."],
    ["Spicy Lover Pack", 98000, 3, 1240, 0, "Sambal Matah Bowl + Mala Noodle + Yuzu Sorbet."],
    ["Light & Refreshing Set", 74000, 0, 640, 1, "Tofu Bowl + Spring Roll + Jasmine Peach Tea."],
    ["Coffee-Free Study Pack", 58000, 0, 520, 1, "Garlic Noodle + Edamame + Lemon Fizz."],
    ["Gelato Party Tub (1L)", 145000, 0, 1400, 1, "Kemasan 1 liter bisa mix 2 rasa gelato."],
    ["Snack Box Seminar (10x)", 230000, 0, 3400, 1, "10 porsi Dimsum & Bites + 10 minuman botol."],
    ["Midnight Craving Box", 112000, 2, 1380, 0, "Wonton Noodle + Karaage Bowl + 2 Gelato."]
  ]
};

const menu = [];
let uid = 1;
for (const [cat, items] of Object.entries(catalogs)) {
  const pool = CATEGORY_PHOTOS[cat] || CATEGORY_PHOTOS["Rice Bowl"];
  items.forEach(([name, price, spicy, cal, veg, desc], idx) => {
    menu.push({
      id: uid++,
      name,
      cat,
      price,
      spicy,
      cal,
      veg: Boolean(veg),
      desc,
      img: pool[idx % pool.length],
      fallback: pool[(idx + 1) % pool.length]
    });
  });
}

const posts = [
  { id: "p1", date: "19 Des 2026", cat: "Noodles", title: "Rahasia Chili Oil yang Harum Tapi Tidak Bikin Perih", excerpt: "Suhu minyak bertahap menjaga aroma cabai tetap wangi.", body: "<p>Tuangkan minyak panas dalam tiga tahap (110°C, 150°C, lalu 180°C) agar bubuk cabai tidak gosong.</p><p>Tambahkan daun jeruk dan bawang putih iris di akhir.</p>" },
  { id: "p2", date: "11 Des 2026", cat: "Gelato", title: "Kenapa Gelato Terasa Lebih Padat dari Es Krim Biasa?", excerpt: "Overrun udara lebih rendah membuat rasa lebih fokus.", body: "<p>Gelato diaduk lebih lambat sehingga kristal es lebih halus dan rasa wijen atau yuzu terasa lebih penuh.</p>" },
  { id: "p3", date: "03 Des 2026", cat: "Tea Bar", title: "Memadukan Teh Dingin dengan Makanan Berbumbu Kuat", excerpt: "Efek reset ringan setelah bowl pedas atau bersaus.", body: "<p>Teh melati atau oolong dingin membantu menyeimbangkan rasa gurih dan minyak pada hidangan utama.</p>" }
];

let cat = "Semua", q = "", sortBy = "default", onlySpicy = false, onlyVeg = false, favOnly = false;
let visibleLimit = 16, orderMode = "Delivery", activeDetailId = null, appliedPromo = null;

let bag = JSON.parse(localStorage.getItem("dr_bag_v3") || "[]");
let favs = JSON.parse(localStorage.getItem("dr_fav_v3") || "[]");
let historyOrders = JSON.parse(localStorage.getItem("dr_hist_v3") || "[]");

const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
const toast = (m) => {
  const t = document.getElementById("toast");
  t.textContent = m;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1900);
};

function attachPhotoFallback(img, catName, titleText) {
  img.addEventListener("error", function () {
    const step = Number(this.dataset.fbStep || "0");
    if (step === 0 && this.dataset.alt) {
      this.dataset.fbStep = "1";
      this.src = this.dataset.alt;
    } else if (step === 1) {
      this.dataset.fbStep = "2";
      this.src = makeFallbackSvg(titleText, catName);
    }
  });
}

// Jam buka otomatis
function updateStoreStatus() {
  const now = new Date();
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = mins >= 600 && mins <= 1290;
  const el = document.getElementById("storeStatus");
  el.textContent = open ? "Buka Sekarang" : "Tutup (Buka 10.00)";
  el.classList.toggle("closed", !open);
}

document.getElementById("totalMenuLabel").textContent = menu.length;
attachPhotoFallback(document.getElementById("heroPhoto"), "Rice Bowl", "DapurRasa");
attachPhotoFallback(document.getElementById("bandPhoto"), "Bundles", "DapurRasa");

function getFilteredMenu() {
  let list = menu.filter((i) => {
    const okCat = cat === "Semua" || i.cat === cat;
    const okFav = !favOnly || favs.includes(i.id);
    const okSpicy = !onlySpicy || i.spicy > 0;
    const okVeg = !onlyVeg || i.veg;
    const okQuery = !q || i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q) || i.cat.toLowerCase().includes(q);
    return okCat && okFav && okSpicy && okVeg && okQuery;
  });

  if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  if (sortBy === "spicy") list.sort((a, b) => b.spicy - a.spicy);
  if (sortBy === "cal-asc") list.sort((a, b) => a.cal - b.cal);
  return list;
}

function renderMenu() {
  const list = getFilteredMenu();
  const sliced = list.slice(0, visibleLimit);
  const grid = document.getElementById("menuGrid");

  document.getElementById("favCount").textContent = favs.length;
  document.getElementById("historyCount").textContent = historyOrders.length;
  document.getElementById("resultCount").textContent = `Menampilkan ${sliced.length} dari ${list.length} menu`;

  grid.innerHTML = sliced.length
    ? sliced.map((i) => {
        const isFav = favs.includes(i.id);
        const tagRight = i.spicy ? `<span class="spicy-tag">${"🌶".repeat(i.spicy)}</span>` : i.veg ? `<span class="veg-tag">VEG</span>` : `<span>${i.cal} kkal</span>`;
        return `
          <article class="card">
            <img src="${i.img}" data-alt="${i.fallback}" alt="${i.name}" loading="lazy" onclick="openDetail(${i.id})" />
            <button type="button" class="fav-mark ${isFav ? "active" : ""}" onclick="toggleFav(${i.id})" title="Favorit">♥</button>
            <div class="card-body">
              <div class="meta-line">
                <span class="card-cat">${i.cat}</span>
                ${tagRight}
              </div>
              <h3 onclick="openDetail(${i.id})">${i.name}</h3>
              <p>${i.desc}</p>
              <div class="card-foot">
                <strong>${rupiah(i.price)}</strong>
                <button type="button" class="add-item" onclick="addBag(${i.id})">+ Pesan</button>
              </div>
            </div>
          </article>`;
      }).join("")
    : `<p style="color:var(--muted);grid-column:1/-1;padding:24px 0;">Tidak ada menu yang cocok dengan filter ini.</p>`;

  grid.querySelectorAll("img").forEach((img, idx) => {
    const item = sliced[idx];
    if (item) attachPhotoFallback(img, item.cat, item.name);
  });

  const hasMore = sliced.length < list.length;
  document.getElementById("loadMoreBtn").style.display = hasMore ? "inline-block" : "none";
  document.getElementById("showAllBtn").style.display = hasMore ? "inline-block" : "none";
}

function renderPosts() {
  const grid = document.getElementById("postsGrid");
  grid.innerHTML = posts.map((p) => {
    const pool = CATEGORY_PHOTOS[p.cat] || CATEGORY_PHOTOS["Tea Bar"];
    return `
      <article class="post-card" onclick="openPost('${p.id}')">
        <img src="${pool[0]}" data-alt="${pool[1] || pool[0]}" alt="${p.title}" loading="lazy" />
        <span class="mono-label">${p.date}</span>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
      </article>`;
  }).join("");

  grid.querySelectorAll("img").forEach((img, idx) => {
    const p = posts[idx];
    if (p) attachPhotoFallback(img, p.cat, p.title);
  });
}

function toggleFav(id) {
  favs = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
  localStorage.setItem("dr_fav_v3", JSON.stringify(favs));
  toast(favs.includes(id) ? "Disimpan ke favorit" : "Dihapus dari favorit");
  renderMenu();
  if (activeDetailId === id) syncDetailFav();
}

function saveBag() {
  localStorage.setItem("dr_bag_v3", JSON.stringify(bag));
  renderBag();
}

function addBag(id) {
  const found = bag.find((x) => x.id === id);
  if (found) found.qty += 1;
  else {
    const item = menu.find((x) => x.id === id);
    if (item) bag.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }
  saveBag();
  toast("Ditambahkan ke keranjang");
}

function stepQty(id, d) {
  const idx = bag.findIndex((x) => x.id === id);
  if (idx === -1) return;
  bag[idx].qty += d;
  if (bag[idx].qty <= 0) bag.splice(idx, 1);
  saveBag();
}

function calcTotals() {
  const qty = bag.reduce((s, x) => s + x.qty, 0);
  const sub = bag.reduce((s, x) => s + x.price * x.qty, 0);
  let disc = 0;
  if (appliedPromo && sub > 0) {
    disc = appliedPromo.type === "pct" ? Math.round(sub * appliedPromo.value) : Math.min(sub, appliedPromo.value);
  }
  const afterDisc = Math.max(0, sub - disc);
  const fee = Math.round(afterDisc * 0.05);
  return { qty, sub, disc, fee, total: afterDisc + fee };
}

function renderBag() {
  const { qty, sub, disc, fee, total } = calcTotals();
  document.getElementById("bagCount").textContent = qty;
  document.getElementById("bagSub").textContent = rupiah(sub);
  document.getElementById("bagDisc").textContent = "-" + rupiah(disc);
  document.getElementById("bagFee").textContent = rupiah(fee);
  document.getElementById("bagTotal").textContent = rupiah(total);

  document.getElementById("bagList").innerHTML = bag.length
    ? bag.map((x) => `
      <div class="bag-row">
        <div><strong>${x.name}</strong><br/><small style="color:var(--muted)">${rupiah(x.price * x.qty)}</small></div>
        <div class="qty-box">
          <button type="button" onclick="stepQty(${x.id},-1)">-</button>
          <span>${x.qty}</span>
          <button type="button" onclick="stepQty(${x.id},1)">+</button>
        </div>
      </div>`).join("")
    : `<p style="color:var(--muted);text-align:center;margin-top:32px">Keranjang masih kosong.</p>`;
}

function buildReceiptText() {
  const { sub, disc, fee, total } = calcTotals();
  const note = document.getElementById("buyerNote").value.trim();
  const lines = bag.map((x) => `- ${x.name} x${x.qty} (${rupiah(x.price * x.qty)})`).join("\n");
  return [
    `DapurRasa (${orderMode})`,
    lines,
    `Subtotal: ${rupiah(sub)}`,
    disc ? `Diskon (${appliedPromo.code}): -${rupiah(disc)}` : null,
    `Layanan (5%): ${rupiah(fee)}`,
    `Total: ${rupiah(total)}`,
    note ? `Catatan: ${note}` : null
  ].filter(Boolean).join("\n");
}

// Drawer & Promo
const drawer = document.getElementById("bagDrawer");
const backdrop = document.getElementById("backdrop");
const setDrawer = (open) => { drawer.classList.toggle("open", open); backdrop.classList.toggle("open", open); };

document.getElementById("openBagBtn").onclick = () => setDrawer(true);
document.getElementById("closeBagBtn").onclick = () => setDrawer(false);
backdrop.onclick = () => setDrawer(false);

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    orderMode = btn.dataset.mode;
  };
});

document.getElementById("applyPromoBtn").onclick = () => {
  const code = document.getElementById("promoInput").value.trim().toUpperCase();
  if (!code) { appliedPromo = null; renderBag(); return toast("Promo dihapus"); }
  if (PROMOS[code]) {
    appliedPromo = { code, ...PROMOS[code] };
    renderBag();
    toast(`${PROMOS[code].label} aktif`);
  } else {
    toast("Kode promo tidak valid");
  }
};

document.getElementById("copyReceiptBtn").onclick = () => {
  if (!bag.length) return toast("Keranjang kosong");
  navigator.clipboard?.writeText(buildReceiptText());
  toast("Struk disalin");
};

document.getElementById("downloadReceiptBtn").onclick = () => {
  if (!bag.length) return toast("Keranjang kosong");
  const blob = new Blob([buildReceiptText()], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "struk-dapurrasa.txt";
  a.click();
  toast("Struk .TXT diunduh");
};

document.getElementById("clearBagBtn").onclick = () => {
  bag = [];
  appliedPromo = null;
  document.getElementById("promoInput").value = "";
  saveBag();
  toast("Keranjang dikosongkan");
};

document.getElementById("waCheckoutBtn").onclick = () => {
  if (!bag.length) return toast("Pilih menu dulu ya");
  const { total } = calcTotals();
  historyOrders.unshift({
    time: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
    mode: orderMode,
    items: bag.map((x) => `${x.name} x${x.qty}`).join(", "),
    total: rupiah(total)
  });
  historyOrders = historyOrders.slice(0, 15);
  localStorage.setItem("dr_hist_v3", JSON.stringify(historyOrders));
  renderMenu();
  window.open(`https://wa.me/${WA_NO}?text=${encodeURIComponent("Halo " + buildReceiptText())}`, "_blank");
};

// History Modal
const historyModal = document.getElementById("historyModal");
document.getElementById("openHistoryBtn").onclick = () => {
  document.getElementById("historyList").innerHTML = historyOrders.length
    ? historyOrders.map((h) => `<div class="history-item"><strong>${h.mode} · ${h.total}</strong><small>${h.time} — ${h.items}</small></div>`).join("")
    : `<p style="color:var(--muted)">Belum ada riwayat pesanan di perangkat ini.</p>`;
  historyModal.classList.add("open");
};
document.getElementById("closeHistoryBtn").onclick = () => historyModal.classList.remove("open");
historyModal.onclick = (e) => { if (e.target === historyModal) historyModal.classList.remove("open"); };

// Filters
document.querySelectorAll(".chip").forEach((b) => {
  b.onclick = () => {
    document.querySelectorAll(".chip").forEach((x) => x.classList.remove("active"));
    b.classList.add("active");
    cat = b.dataset.cat;
    visibleLimit = 16;
    renderMenu();
  };
});

document.getElementById("openFavBtn").onclick = function () {
  favOnly = !favOnly;
  this.classList.toggle("active", favOnly);
  visibleLimit = 32;
  renderMenu();
};

document.getElementById("onlySpicy").onchange = (e) => { onlySpicy = e.target.checked; visibleLimit = 16; renderMenu(); };
document.getElementById("onlyVeg").onchange = (e) => { onlyVeg = e.target.checked; visibleLimit = 16; renderMenu(); };
document.getElementById("sortMenu").onchange = (e) => { sortBy = e.target.value; renderMenu(); };
document.getElementById("searchMenu").oninput = (e) => { q = e.target.value.trim().toLowerCase(); visibleLimit = 24; renderMenu(); };
document.getElementById("loadMoreBtn").onclick = () => { visibleLimit += 16; renderMenu(); };
document.getElementById("showAllBtn").onclick = () => { visibleLimit = menu.length; renderMenu(); };

document.getElementById("resetFilters").onclick = () => {
  cat = "Semua"; q = ""; sortBy = "default"; onlySpicy = false; onlyVeg = false; favOnly = false; visibleLimit = 16;
  document.getElementById("searchMenu").value = "";
  document.getElementById("sortMenu").value = "default";
  document.getElementById("onlySpicy").checked = false;
  document.getElementById("onlyVeg").checked = false;
  document.getElementById("openFavBtn").classList.remove("active");
  document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("active", x.dataset.cat === "Semua"));
  renderMenu();
};

// Detail & Post Modals
const detailModal = document.getElementById("detailModal");
function syncDetailFav() {
  document.getElementById("dFavBtn").textContent = favs.includes(activeDetailId) ? "Tersimpan di Favorit ♥" : "Simpan Favorit";
}
function openDetail(id) {
  const item = menu.find((x) => x.id === id);
  if (!item) return;
  activeDetailId = id;
  document.getElementById("dCat").textContent = item.cat;
  const img = document.getElementById("dImg");
  img.dataset.fbStep = "0";
  img.dataset.alt = item.fallback;
  img.src = item.img;
  attachPhotoFallback(img, item.cat, item.name);
  document.getElementById("dTitle").textContent = item.name;
  document.getElementById("dDesc").textContent = item.desc;
  document.getElementById("dPrice").textContent = rupiah(item.price);
  document.getElementById("dCal").textContent = item.cal + " kkal";
  document.getElementById("dSpicy").textContent = item.spicy ? `${item.spicy}/3` : "Tidak pedas";
  syncDetailFav();
  detailModal.classList.add("open");
}
document.getElementById("dAddBtn").onclick = () => { if (activeDetailId) { addBag(activeDetailId); detailModal.classList.remove("open"); } };
document.getElementById("dFavBtn").onclick = () => { if (activeDetailId) toggleFav(activeDetailId); };
document.getElementById("closeDetailBtn").onclick = () => detailModal.classList.remove("open");
detailModal.onclick = (e) => { if (e.target === detailModal) detailModal.classList.remove("open"); };

const postModal = document.getElementById("postModal");
function openPost(id) {
  const p = posts.find((x) => x.id === id);
  if (!p) return;
  const pool = CATEGORY_PHOTOS[p.cat] || CATEGORY_PHOTOS["Tea Bar"];
  document.getElementById("postDate").textContent = p.date;
  document.getElementById("postTitle").textContent = p.title;
  const img = document.getElementById("postImg");
  img.dataset.fbStep = "0";
  img.dataset.alt = pool[1] || pool[0];
  img.src = pool[0];
  attachPhotoFallback(img, p.cat, p.title);
  document.getElementById("postBody").innerHTML = p.body;
  postModal.classList.add("open");
}
document.getElementById("closePostBtn").onclick = () => postModal.classList.remove("open");
postModal.onclick = (e) => { if (e.target === postModal) postModal.classList.remove("open"); };

updateStoreStatus();
renderMenu();
renderPosts();
renderBag();

// Muat SETELAH script.js
// Foto milik sendiri (paling akurat): "Nama Menu": "foto/nama.jpg"
const FOTO_SAYA = {};
// Kata kunci foto, urutannya sama dengan daftar menu
const KUNCI = `miso chicken|salmon rice bowl|bulgogi|chicken karaage|tofu teriyaki|nasi bebek|gyudon|sichuan chicken|ebi fry|beef steak rice|kimchi fried rice|grilled fish rice
wonton noodles|mushroom ramen|dandan noodles|duck noodles|scallion oil noodles|tom yum noodle|shoyu ramen|laksa|prawn noodles|beef noodles|cold soba|char siu noodles
siomay|har gow|gyoza|tofu skin roll|chicken feet dim sum|salted egg bun|salt pepper tofu|fried enoki|spring rolls|popcorn chicken|fried wonton|edamame
yuzu sorbet|black sesame ice cream|pistachio gelato|chocolate gelato|milk tea ice cream|strawberry sorbet|salted caramel ice cream|coconut ice cream|mango sorbet|green tea ice cream|earl grey ice cream|mint chocolate chip ice cream
peach iced tea|ginger lemongrass drink|yuzu drink|hojicha latte|lychee tea|pear tea|matcha drink|tamarind juice|lemon iced tea|chrysanthemum tea|passion fruit tea|apple cinnamon tea
rice bowl meal|noodle dinner|gelato cups|bento boxes|dim sum platter|family dinner table|spicy food|fruit salad|study desk snacks|gelato tub|snack box|late night food`.split(/[|\n]/);

const KEY_FOTO = "dr_foto_v1";
let cacheFoto = {};
try { cacheFoto = JSON.parse(localStorage.getItem(KEY_FOTO)) || {}; } catch {}
menu.forEach((m, n) => {
  m.kunci = KUNCI[n];
  m.img = FOTO_SAYA[m.name] || cacheFoto[m.name]?.img || makeFallbackSvg(m.name, m.cat);
  m.fallback = makeFallbackSvg(m.name, m.cat);
});

const antre = [], dicari = new Set();
let sibuk = false;
async function cariFoto() {
  if (sibuk) return;
  sibuk = true;
  while (antre.length) {
    const m = antre.shift();
    try {
      const p = new URLSearchParams({ action: "query", generator: "search", gsrsearch: "filetype:bitmap " + m.kunci, gsrnamespace: 6, gsrlimit: 15, prop: "imageinfo", iiprop: "url", iiurlwidth: 500, format: "json", origin: "*" });
      const data = await (await fetch("https://commons.wikimedia.org/w/api.php?" + p)).json();
      const terpakai = new Set(Object.values(cacheFoto).map((f) => f.img));
      const hasil = Object.values(data.query?.pages || {}).sort((a, b) => a.index - b.index)
        .map((x) => x.imageinfo?.[0]).find((f) => f && !terpakai.has(f.thumburl));
      if (!hasil) continue;
      m.img = hasil.thumburl;
      cacheFoto[m.name] = { img: m.img, sumber: hasil.descriptionurl };
      localStorage.setItem(KEY_FOTO, JSON.stringify(cacheFoto));
      const el = document.querySelector(`#menuGrid img[alt="${m.name}"]`);
      if (el) el.src = m.img;
    } catch { dicari.delete(m.id); }
  }
  sibuk = false;
}
const renderAsli = renderMenu;
renderMenu = function () {
  renderAsli();
  getFilteredMenu().slice(0, visibleLimit).forEach((m) => {
    if (!FOTO_SAYA[m.name] && !cacheFoto[m.name] && !dicari.has(m.id)) { dicari.add(m.id); antre.push(m); }
  });
  cariFoto();
};

const buat = (tag, props, induk) => induk.appendChild(Object.assign(document.createElement(tag), props));

// Sumber foto di detail
const detailAsli = openDetail;
const sumber = buat("a", { target: "_blank", textContent: "Lihat sumber foto" }, document.querySelector("#detailModal .modal-pad"));
openDetail = function (id) {
  detailAsli(id);
  const m = menu.find((x) => x.id === id), s = cacheFoto[m.name]?.sumber;
  sumber.hidden = !s || !!FOTO_SAYA[m.name];
  if (s) sumber.href = s;
};

// Filter budget
let budget = Infinity;
const filterAsli = getFilteredMenu;
getFilteredMenu = () => filterAsli().filter((m) => m.price <= budget);
const toolbar = document.querySelector(".toolbar-right");
const pilih = buat("select", { className: "select-input", ariaLabel: "Batas harga" }, toolbar);
[["Semua harga", ""], ["Maks. Rp 25.000", 25000], ["Maks. Rp 40.000", 40000], ["Maks. Rp 75.000", 75000]].forEach(([t, v]) => pilih.add(new Option(t, v)));
pilih.onchange = () => { budget = Number(pilih.value) || Infinity; renderMenu(); };
document.getElementById("resetFilters").addEventListener("click", () => { budget = Infinity; pilih.value = ""; renderMenu(); });

// Pilihkan menu acak sesuai filter
buat("button", { className: "btn-line", textContent: "Pilihkan aku" }, toolbar).onclick = () => {
  const l = getFilteredMenu();
  if (!l.length) return toast("Tidak ada menu yang cocok");
  openDetail(l[Math.floor(Math.random() * l.length)].id);
};

// Mode gelap
const root = document.documentElement;
root.classList.toggle("gelap", localStorage.getItem("dr_gelap") === "1");
buat("button", { className: "ghost-btn", textContent: "Terang / gelap" }, document.querySelector(".nav-actions")).onclick = () =>
  localStorage.setItem("dr_gelap", root.classList.toggle("gelap") ? "1" : "0");

// Progres gratis ongkir (min. Rp 75.000, radius 3 km)
const info = document.createElement("div");
info.className = "ongkir";
document.querySelector(".drawer-bottom").prepend(info);
const bagAsli = renderBag;
renderBag = function () {
  bagAsli();
  const { sub } = calcTotals(), sisa = 75000 - sub;
  info.innerHTML = `${sisa > 0 ? "Kurang " + rupiah(sisa) + " lagi untuk gratis ongkir" : "Dapat gratis ongkir"} (radius 3 km)<progress max="75000" value="${sub}"></progress>`;
};

// Pesan lagi dari riwayat terakhir
buat("button", { className: "btn-line", textContent: "Pesan lagi pesanan terakhir" }, document.querySelector("#historyModal .modal-box")).onclick = () => {
  const last = historyOrders[0];
  if (!last) return toast("Belum ada riwayat");
  menu.forEach((m) => {
    const cocok = last.items.split(", ").find((t) => t.startsWith(m.name + " x"));
    if (cocok) for (let n = Number(cocok.slice(m.name.length + 2)); n > 0; n--) addBag(m.id);
  });
};

renderMenu();
renderBag();