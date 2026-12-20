/* EcoQuest — 16 Lokasyon x 20 Etkinlik = 320 Etkinlik */
const SUPABASE_URL = "https://PROJE_ID.supabase.co";
const SUPABASE_ANON_KEY = "SENIN_ANON_KEY";
const sb = (window.supabase && SUPABASE_URL.includes("supabase.co"))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;
const STORAGE_KEY = "ecoquest_v6";

const LOCATIONS = [
    { name: "İzmir (Ege Kıyısı)", img: "https://images.unsplash.com/photo-1589561454226-796a8aa89b05?auto=format&fit=crop&w=800&q=80", prefix: "İzmir" },
    { name: "İstanbul (Marmara)", img: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80", prefix: "İstanbul" },
    { name: "Ankara (İç Anadolu)", img: "https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?auto=format&fit=crop&w=800&q=80", prefix: "Ankara" },
    { name: "Antalya (Akdeniz)", img: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80", prefix: "Antalya" },
    { name: "Bursa (Marmara)", img: "https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=800&q=80", prefix: "Bursa" },
    { name: "Eskişehir (İç Anadolu)", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80", prefix: "Eskişehir" },
    { name: "Muğla (Ege & Akdeniz)", img: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80", prefix: "Muğla" },
    { name: "Trabzon (Doğu Karadeniz)", img: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&w=800&q=80", prefix: "Trabzon" },
    { name: "Samsun (Orta Karadeniz)", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", prefix: "Samsun" },
    { name: "Çanakkale (Kuzey Ege)", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80", prefix: "Çanakkale" },
    { name: "Mersin (Doğu Akdeniz)", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80", prefix: "Mersin" },
    { name: "Konya (İç Anadolu)", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80", prefix: "Konya" },
    { name: "Nevşehir / Kapadokya", img: "https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?auto=format&fit=crop&w=800&q=80", prefix: "Kapadokya" },
    { name: "Gaziantep (Güneydoğu)", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", prefix: "Gaziantep" },
    { name: "Erzurum (Doğu Anadolu)", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80", prefix: "Erzurum" },
    { name: "Van (Doğu Anadolu)", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", prefix: "Van" }
];

const EVENT_SPECS = [
    { label: "Doğa Yürüyüşü", cat: "Doğa Yürüyüşü", pts: 35, venueKind: "Patika & Orman Yolu", img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80" },
    { label: "Hafta Sonu Kampı", cat: "Kamp", pts: 40, venueKind: "Çadır Kamp Alanı", img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80" },
    { label: "Doğa Bisiklet Rotası", cat: "Bisiklet", pts: 35, venueKind: "Bisiklet Parkuru", img: "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=800&q=80" },
    { label: "Fidan Dikim Şenliği", cat: "Fidan Dikimi", pts: 40, venueKind: "Ağaçlandırma Sahası", img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80" },
    { label: "Kıyı Temizliği", cat: "Kıyı Temizliği", pts: 40, venueKind: "Sahil & Koy Kıyısı", img: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=800&q=80" },
    { label: "Kuş Gözlem Sabahı", cat: "Keşif", pts: 30, venueKind: "Sulak Alan & Kule", img: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80" },
    { label: "Doğa Fotoğrafçılığı", cat: "Atölye", pts: 25, venueKind: "Seyir Terası", img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80" },
    { label: "Açık Hava Yogası", cat: "Wellness", pts: 25, venueKind: "Çimenlik Alan", img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80" },
    { label: "Bitki & Flora Keşfi", cat: "Keşif", pts: 30, venueKind: "Botanik Bahçe", img: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=80" },
    { label: "Yıldız Gözlem Gecesi", cat: "Kamp", pts: 35, venueKind: "Işık Kirliliğinden Uzak Yayla", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80" },
    { label: "Kano & Kürek Buluşması", cat: "Su Sporları", pts: 35, venueKind: "Göl / Nehir İskelesi", img: "https://images.unsplash.com/photo-1472745942893-4b9f730c7668?auto=format&fit=crop&w=800&q=80" },
    { label: "Doğada Suluboya Resmi", cat: "Atölye", pts: 25, venueKind: "Gölet Kenarı", img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=800&q=80" },
    { label: "Böcek Oteli Atölyesi", cat: "Atölye", pts: 30, venueKind: "Eko-Park Atölye Alanı", img: "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=800&q=80" },
    { label: "İleri Dönüşüm Atölyesi", cat: "Atölye", pts: 30, venueKind: "Sıfır Atık İstasyonu", img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=800&q=80" },
    { label: "Orman Banyosu", cat: "Wellness", pts: 25, venueKind: "Sedir / Çam Korusu", img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80" },
    { label: "Mini Teraryum Atölyesi", cat: "Atölye", pts: 30, venueKind: "Sera & Bahçe Evi", img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80" },
    { label: "Açık Hava Belgesel Gecesi", cat: "Topluluk", pts: 25, venueKind: "Amfi Doğa Sahnesi", img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=80" },
    { label: "Sıfır Atık Pikniği", cat: "Topluluk", pts: 25, venueKind: "Mesire Çayırı", img: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?auto=format&fit=crop&w=800&q=80" },
    { label: "Patika Doğa Koşusu", cat: "Doğa Yürüyüşü", pts: 40, venueKind: "Yüksek Eğim Parkuru", img: "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=800&q=80" },
    { label: "Gün Batımı Eko-Keşif", cat: "Keşif", pts: 30, venueKind: "Kanyon / Tepe Rotası", img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80" }
];

const DAILY_QUESTS = [
    { id: "q1", icon: "🥤", title: "Kendi Mataranı Kullan", desc: "Gün boyu tek kullanımlık şişe alma.", pts: 15 },
    { id: "q2", icon: "🛍️", title: "Bez Çanta ile Alışveriş", desc: "Poşet yerine bez çanta kullan.", pts: 10 },
    { id: "q3", icon: "💡", title: "Gereksiz Işıkları Kapat", desc: "Boş odaların ışığını söndür.", pts: 10 },
    { id: "q4", icon: "💧", title: "Kısa Duş Süresi", desc: "Su tasarrufu için duşunu 5 dakikada tut.", pts: 15 },
    { id: "q5", icon: "🚶", title: "Yürü veya Bisikletle Git", desc: "Kısa mesafede araç kullanma.", pts: 15 },
    { id: "q6", icon: "♻️", title: "Atıkları Ayrıştır", desc: "Plastik, cam ve kağıdı ayır.", pts: 10 },
    { id: "q7", icon: "🥗", title: "Bitki Bazlı Öğün", desc: "En az bir öğünde bitkisel besin seç.", pts: 10 },
    { id: "q8", icon: "🐦", title: "Canlılara Su Bırak", desc: "Dışarıya temiz bir kap su koy.", pts: 5 }
];

const INFO_CARDS = [
    { tag: "İklim", title: "Karbon Ayak İzi", text: "Günlük ulaşım ve enerji tüketiminin atmosfere bıraktığı sera gazı miktarıdır." },
    { tag: "Orman", title: "1 Ton Kağıt = 17 Ağaç", text: "Geri dönüştürülen kağıt hem ormanları hem de üretim suyunu korur." },
    { tag: "Su", title: "Sanal Su Tüketimi", text: "Tekstil üretiminde harcanan suyu azaltmak için dayanıklı ürün seçin." },
    { tag: "Biyoçeşitlilik", title: "Tozlayıcılar", text: "Arılar ve kelebekler gıda ekosisteminin temelidir." },
    { tag: "Plastik", title: "Mikroplastikler", text: "Doğaya karışan plastikler besin zincirine girer." },
    { tag: "Enerji", title: "Güneş & Rüzgar", text: "Yenilenebilir kaynaklar fosil yakıtlara göre çok daha düşük emisyon üretir." },
    { tag: "Toprak", title: "Kompost Döngüsü", text: "Organik atıklar toprağın su tutma kapasitesini artırır." },
    { tag: "Kıyı", title: "Deniz Çöpleri", text: "Kıyı temizlikleri deniz kaplumbağaları ve kuşları korur." },
    { tag: "Ulaşım", title: "Mikromobilite", text: "Bisiklet ve yürüyüş şehir hava kalitesini hızla iyileştirir." },
    { tag: "Tüketim", title: "Onarım Kültürü", text: "Atmak yerine onarmak hammadde ihtiyacını azaltır." },
    { tag: "Sulak Alan", title: "Göçmen Kuşlar", text: "Sulak alanlar taşkın önleme ve karbon tutmada kritiktir." },
    { tag: "Yerel", title: "Mevsiminde Gıda", text: "Soğuk zincir ve uzun taşımacılık emisyonunu düşürür." }
];

const DOCUMENTARIES = [
    { id: "d1", title: "Gezegenimiz: Ormanlar", duration: "48 dk", desc: "Orman ekosistemlerindeki yaşam döngüsü.", url: "https://www.youtube.com/results?search_query=our+planet+forests+documentary" },
    { id: "d2", title: "Mavi Gezegen", duration: "52 dk", desc: "Okyanuslardaki mercan resifleri.", url: "https://www.youtube.com/results?search_query=blue+planet+documentary" },
    { id: "d3", title: "Sulak Alanlar", duration: "35 dk", desc: "Göçmen kuşların durakları.", url: "https://www.youtube.com/results?search_query=sulak+alanlar+belgesel" },
    { id: "d4", title: "Toprağı Öp", duration: "44 dk", desc: "Onarıcı tarım ve karbon tutumu.", url: "https://www.youtube.com/results?search_query=kiss+the+ground+documentary" },
    { id: "d5", title: "Plastik Okyanus", duration: "40 dk", desc: "Denizlerdeki plastik kirliliği.", url: "https://www.youtube.com/results?search_query=a+plastic+ocean+documentary" },
    { id: "d6", title: "Anadolu Yaban Hayatı", duration: "38 dk", desc: "Türkiye'nin nadir türleri.", url: "https://www.youtube.com/results?search_query=yaban+hayati+belgesel" },
    { id: "d7", title: "2040 Çözümleri", duration: "45 dk", desc: "Sürdürülebilir gelecek modelleri.", url: "https://www.youtube.com/results?search_query=2040+documentary" },
    { id: "d8", title: "Su Kaynakları", duration: "42 dk", desc: "Tatlı suyun korunması.", url: "https://www.youtube.com/results?search_query=su+belgeseli" },
    { id: "d9", title: "Arıların Dünyası", duration: "36 dk", desc: "Ekosistemin küçük kahramanları.", url: "https://www.youtube.com/results?search_query=bees+documentary" },
    { id: "d10", title: "Sıfır Atık Şehirler", duration: "30 dk", desc: "Döngüsel ekonomi uygulamaları.", url: "https://www.youtube.com/results?search_query=zero+waste+cities+documentary" }
];

const QUIZ_QUESTIONS = [
    { q: "Bir plastik şişenin doğada yok olması ortalama kaç yıl sürer?", opts: ["10 yıl", "50 yıl", "450 yıl", "1000 yıl"], ans: 2 },
    { q: "1 ton kağıdın geri dönüşümü yaklaşık kaç ağacı kurtarır?", opts: ["3 ağaç", "17 ağaç", "50 ağaç", "100 ağaç"], ans: 1 },
    { q: "Hangisi yenilenebilir enerji kaynağıdır?", opts: ["Kömür", "Doğalgaz", "Güneş Enerjisi", "Petrol"], ans: 2 },
    { q: "Organik atıkların gübreye dönüşmesi nedir?", opts: ["Kompost", "Erozyon", "Damıtma", "Sublimasyon"], ans: 0 },
    { q: "Sera etkisi hangi gazlarla artar?", opts: ["Sera gazları", "Soygazlar", "Azot", "Argon"], ans: 0 }
];

const RECYCLE_ITEMS = [
    { emoji: "🧴", name: "Plastik Su Şişesi", bin: "plastik" },
    { emoji: "📦", name: "Karton Kargo Kutusu", bin: "kagit" },
    { emoji: "🫙", name: "Cam Reçel Kavanozu", bin: "cam" },
    { emoji: "🍌", name: "Muz Kabuğu", bin: "organik" },
    { emoji: "📰", name: "Gazete Kağıdı", bin: "kagit" },
    { emoji: "🍾", name: "Cam Şişe", bin: "cam" }
];

const CLUBS = [
    { id: "c1", name: "Ege Kıyı & Patika Ekibi", members: 412, desc: "İzmir ve Muğla rotaları." },
    { id: "c2", name: "Sıfır Atık Gençlik", members: 589, desc: "Atıksız yaşam atölyeleri." },
    { id: "c3", name: "Karadeniz Yayla Kulübü", members: 325, desc: "Trabzon ve Samsun turları." },
    { id: "c4", name: "Kapadokya Doğa İzleri", members: 274, desc: "Vadi yürüyüşleri ve gözlem." }
];

function emptyProfile() {
    return {
        avatar: "🌿",
        profilePhoto: "",
        profileInfo: { phone: "", city: "İzmir (Ege Kıyısı)", bio: "" },
        registrations: {},
        verifiedEvents: [],
        completedQuests: [],
        watchedDocs: [],
        joinedClubs: [],
        quizAnswered: [],
        quizScore: 0,
        recycleCompleted: false,
        customEvents: []
    };
}

let appState = {
    accounts: [],
    currentUserEmail: null,
    guest: emptyProfile(),
    users: {},
    posts: [
        { author: "Elif K.", time: "2 saat önce", text: "Yamanlar Dağı'nda kıyı ve patika temizliği yaptık! 🌲♻️" },
        { author: "Mert A.", time: "5 saat önce", text: "Matara görevimi tamamladım, sıradaki hedefim Kapadokya yürüyüşü. 🌿" }
    ]
};

let activeRegEventId = null;
let quizIdx = 0;
let gameIdx = 0;
let gameCorrect = 0;
let toastTimer = null;

function loadStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return;
        appState.accounts = Array.isArray(parsed.accounts) ? parsed.accounts : [];
        appState.currentUserEmail = typeof parsed.currentUserEmail === "string" ? parsed.currentUserEmail : null;
        appState.guest = Object.assign(emptyProfile(), parsed.guest || {});
        appState.users = parsed.users && typeof parsed.users === "object" ? parsed.users : {};
        if (Array.isArray(parsed.posts) && parsed.posts.length) appState.posts = parsed.posts;
        if (appState.currentUserEmail && !appState.accounts.some(a => a.email === appState.currentUserEmail)) {
            appState.currentUserEmail = null;
        }
    } catch (_) { }
}

function saveStorage() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (_) { }
}

function getCurrentAccount() {
    if (!appState.currentUserEmail) return null;
    return appState.accounts.find(a => a.email === appState.currentUserEmail) || null;
}

function getProfile() {
    const acc = getCurrentAccount();
    if (!acc) return appState.guest;
    if (!appState.users[acc.email]) appState.users[acc.email] = emptyProfile();
    return appState.users[acc.email];
}

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function setHTML(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
}

function setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val || "";
}

function escapeAttr(str) {
    let appState = {
        accounts: [],
        currentUserEmail: null,
        guest: emptyProfile(),
        users: {},
        posts: [
            { author: "Elif K.", time: "2 saat önce", text: "Yamanlar Dağı'nda kıyı ve patika temizliği yaptık! 🌲♻️" },
            { author: "Mert A.", time: "5 saat önce", text: "Matara görevimi tamamladım, sıradaki hedefim Kapadokya yürüyüşü. 🌿" }
        ]
    };
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function showView(viewName) {
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");
    const btn = document.querySelector('.nav-btn[data-view="' + viewName + '"]');
    if (btn) btn.classList.add("active");
    if (viewName === "dashboard") renderDashboard();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add("open");
}

function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove("open");
}

function setAuthMode(mode) {
    const isReg = mode === "register";
    setText("authModalTitle", isReg ? "Üye Ol" : "Giriş Yap");
    const tabL = document.getElementById("tabLogin");
    const tabR = document.getElementById("tabRegister");
    const formL = document.getElementById("loginForm");
    const formR = document.getElementById("registerForm");
    if (tabL) tabL.classList.toggle("active", !isReg);
    if (tabR) tabR.classList.toggle("active", isReg);
    if (formL) formL.style.display = isReg ? "none" : "grid";
    if (formR) formR.style.display = isReg ? "grid" : "none";
}

function openAuthModal(mode) {
    setAuthMode(mode || "login");
    openModal("authModal");
}

function submitRegister(e) {
    e.preventDefault();
    const name = (document.getElementById("regAuthName")?.value || "").trim();
    const email = (document.getElementById("regAuthEmail")?.value || "").trim().toLowerCase();
    const pass = document.getElementById("regAuthPass")?.value || "";
    if (!name || !email || pass.length < 6) {
        showToast("Ad, e-posta ve en az 6 karakter şifre gir.");
        return;
    }
    if (appState.accounts.some(a => a.email === email)) {
        showToast("Bu e-posta zaten kayıtlı, giriş yap.");
        setVal("loginEmail", email);
        setAuthMode("login");
        return;
    }
    appState.accounts.push({ name: name, email: email, pass: pass });
    appState.currentUserEmail = email;
    if (!appState.users[email]) {
        appState.users[email] = Object.assign(emptyProfile(), JSON.parse(JSON.stringify(appState.guest)));
        appState.guest = emptyProfile();
    }
    saveStorage();
    updateAuthAndPointsUI();
    renderAll();
    closeModal("authModal");
    e.target.reset();
    showToast("Hoş geldin " + name + "! 🌿");
}

function submitLogin(e) {
    e.preventDefault();
    const email = (document.getElementById("loginEmail")?.value || "").trim().toLowerCase();
    const pass = document.getElementById("loginPass")?.value || "";
    const acc = appState.accounts.find(a => a.email === email && a.pass === pass);
    if (!acc) {
        showToast("E-posta veya şifre hatalı.");
        return;
    }
    appState.currentUserEmail = acc.email;
    if (!appState.users[acc.email]) appState.users[acc.email] = emptyProfile();
    saveStorage();
    updateAuthAndPointsUI();
    renderAll();
    closeModal("authModal");
    e.target.reset();
    showToast("Tekrar hoş geldin " + acc.name + "! 🌿");
}

function logoutUser() {
    appState.currentUserEmail = null;
    saveStorage();
    updateAuthAndPointsUI();
    renderAll();
    showToast("Çıkış yapıldı.");
}

function buildAllEvents() {
    const prof = getProfile();
    const list = Array.isArray(prof.customEvents) ? prof.customEvents.slice() : [];
    let counter = 1;
    LOCATIONS.forEach((loc, lIdx) => {
        EVENT_SPECS.forEach((spec, sIdx) => {
            const day = ((lIdx * 3 + sIdx) % 28) + 1;
            list.push({
                id: "ev-" + (counter++),
                title: loc.prefix + " " + spec.label,
                city: loc.name,
                venue: loc.prefix + " " + spec.venueKind + " #" + (sIdx + 1),
                cat: spec.cat,
                pts: spec.pts,
                date: String(day).padStart(2, "0") + " Ocak 2027",
                participants: 9 + ((lIdx + sIdx * 2) % 18),
                img: spec.img
            });
        });
    });
    return list;
}

function calculatePoints() {
    const prof = getProfile();
    const allEv = buildAllEvents();
    const evPts = prof.verifiedEvents.reduce((sum, id) => {
        const found = allEv.find(e => e.id === id);
        return sum + (found ? found.pts : 30);
    }, 0) + (prof.customEvents.length * 40);
    const questPts = prof.completedQuests.reduce((sum, id) => {
        const q = DAILY_QUESTS.find(x => x.id === id);
        return sum + (q ? q.pts : 0);
    }, 0);
    const docPts = prof.watchedDocs.length * 5;
    const quizPts = prof.quizScore || 0;
    const gamePts = prof.recycleCompleted ? 5 : 0;
    const clubPts = prof.joinedClubs.length * 5;
    return {
        evPts: evPts,
        questPts: questPts,
        docPts: docPts,
        quizPts: quizPts,
        gamePts: gamePts,
        clubPts: clubPts,
        total: evPts + questPts + docPts + quizPts + gamePts + clubPts
    };
}

function getRank(total) {
    if (total >= 250) return { badge: "🌍 Doğa Elçisi", next: "En yüksek rütbe!" };
    if (total >= 120) return { badge: "🌲 Orman Muhafızı", next: "Doğa Elçisi'ne " + (250 - total) + " puan kaldı" };
    if (total >= 50) return { badge: "🌿 Fidan", next: "Orman Muhafızı'na " + (120 - total) + " puan kaldı" };
    return { badge: "🌱 Tohum", next: "Fidan'a " + (50 - total) + " puan kaldı" };
}

function updateAuthAndPointsUI() {
    const pts = calculatePoints();
    const rank = getRank(pts.total);
    const acc = getCurrentAccount();

    setText("navPoints", pts.total);
    setText("profileTotalPoints", pts.total + " Puan");
    setText("profileRankBadge", rank.badge);
    setText("profileNextRank", rank.next);
    setText("pbEvents", pts.evPts + " p");
    setText("pbQuests", pts.questPts + " p");
    setText("pbDocs", pts.docPts + " p");
    setText("pbQuiz", pts.quizPts + " p");
    setText("pbGame", pts.gamePts + " p");
    setText("pbClubs", pts.clubPts + " p");

    const loginBtn = document.getElementById("loginNavBtn");
    const regBtn = document.getElementById("registerNavBtn");
    if (acc) {
        if (loginBtn) loginBtn.style.display = "none";
        if (regBtn) {
            regBtn.style.display = "inline-block";
            regBtn.textContent = "👤 " + acc.name;
            regBtn.onclick = function () { showView("dashboard"); };
        }
    } else {
        if (loginBtn) {
            loginBtn.style.display = "inline-block";
            loginBtn.textContent = "Giriş Yap";
            loginBtn.onclick = function () { openAuthModal("login"); };
        }
        if (regBtn) {
            regBtn.style.display = "inline-block";
            regBtn.textContent = "Üye Ol →";
            regBtn.onclick = function () { openAuthModal("register"); };
        }
    }
}

function populateSelects() {
    ["heroCitySelect", "eventCityFilter", "newEvCity", "profCity"].forEach(id => {
        const sel = document.getElementById(id);
        if (!sel) return;
        const isFilter = id === "heroCitySelect" || id === "eventCityFilter";
        sel.innerHTML = isFilter ? '<option value="all">Tüm Lokasyonlar (16)</option>' : "";
        LOCATIONS.forEach(loc => {
            const opt = document.createElement("option");
            opt.value = loc.name;
            opt.textContent = loc.name;
            sel.appendChild(opt);
        });
    });
    const catSel = document.getElementById("eventCatFilter");
    if (catSel) {
        catSel.innerHTML = '<option value="all">Tüm Kategoriler</option>';
        Array.from(new Set(EVENT_SPECS.map(s => s.cat))).forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat;
            opt.textContent = cat;
            catSel.appendChild(opt);
        });
    }
}

function openLocationEvents(cityName) {
    setVal("eventCityFilter", cityName);
    setVal("eventSearchInput", "");
    renderEvents();
    showView("events");
}

function searchFromHero() {
    setVal("eventSearchInput", document.getElementById("heroSearchInput")?.value || "");
    setVal("eventCityFilter", document.getElementById("heroCitySelect")?.value || "all");
    renderEvents();
    showView("events");
}

function renderCities() {
    setHTML("homeCitiesGrid", LOCATIONS.slice(0, 8).map(l =>
        '<div class="city-card" style="background-image:url(\'' + l.img + '\')" onclick="openLocationEvents(\'' + escapeAttr(l.name) + '\')">' +
        '<div class="city-card-info"><strong>📍 ' + l.prefix + '</strong><small>20 Etkinlik</small></div></div>'
    ).join(""));
    setHTML("allCitiesGrid", LOCATIONS.map(l =>
        '<div class="city-card" style="background-image:url(\'' + l.img + '\')" onclick="openLocationEvents(\'' + escapeAttr(l.name) + '\')">' +
        '<div class="city-card-info"><strong>📍 ' + l.name + '</strong><small>20 Farklı Mekan • Tıkla</small></div></div>'
    ).join(""));
}

function createEventCardHTML(ev) {
    const prof = getProfile();
    const reg = Boolean(prof.registrations[ev.id]);
    const ver = prof.verifiedEvents.includes(ev.id);
    const label = ver ? "✓ Puan Alındı" : reg ? "🎫 Belge / Kanıtla" : "Kayıt Ol →";
    const cls = ver ? "btn-lime joined-btn" : reg ? "btn-lime pending-btn" : "btn-lime";
    return (
        '<div class="event-card" style="background-image:url(\'' + ev.img + '\')">' +
        '<div class="event-card-top"><span class="cat-badge">' + ev.cat + '</span><span class="pts-badge">+' + ev.pts + ' Puan</span></div>' +
        '<div class="event-card-bottom"><h3>' + ev.title + '</h3>' +
        '<div class="event-meta">📍 ' + ev.city + ' • ' + ev.venue + '<br/>📅 ' + ev.date + ' • 👥 ' + (ev.participants + (reg ? 1 : 0)) + ' kişi</div>' +
        '<button class="' + cls + '" onclick="handleEventAction(\'' + ev.id + '\')">' + label + '</button></div></div>'
    );
}

function renderEvents() {
    const allEv = buildAllEvents();
    setHTML("homeEventsGrid", [allEv[40], allEv[0], allEv[160]].filter(Boolean).map(createEventCardHTML).join(""));
    const q = (document.getElementById("eventSearchInput")?.value || "").toLowerCase().trim();
    const city = document.getElementById("eventCityFilter")?.value || "all";
    const cat = document.getElementById("eventCatFilter")?.value || "all";
    const filtered = allEv.filter(ev =>
        (city === "all" || ev.city === city) &&
        (cat === "all" || ev.cat === cat) &&
        (!q || (ev.title + " " + ev.venue + " " + ev.city).toLowerCase().includes(q))
    );
    setText("eventsCountLabel", filtered.length);
    setHTML("eventsGrid", filtered.length ? filtered.map(createEventCardHTML).join("") : '<p style="color:var(--text-muted)">Etkinlik bulunamadı.</p>');
}

function handleEventAction(id) {
    const prof = getProfile();
    if (prof.registrations[id]) { openTicketModal(id); return; }
    const ev = buildAllEvents().find(e => e.id === id);
    if (!ev) return;
    activeRegEventId = id;
    setHTML("regEventSummary", "<strong>🌲 " + ev.title + "</strong><br/>📍 " + ev.city + " • " + ev.venue + " | 📅 " + ev.date + " | 🏆 <strong>+" + ev.pts + " Puan</strong>");
    const acc = getCurrentAccount();
    setVal("regFullName", acc ? acc.name : "");
    setVal("regPhone", prof.profileInfo.phone);
    openModal("eventRegModal");
}

function submitEventRegistration(e) {
    e.preventDefault();
    if (!activeRegEventId) return;
    const prof = getProfile();
    const code = "ECO-" + Math.floor(1000 + Math.random() * 9000);
    prof.registrations[activeRegEventId] = {
        code: code,
        fullName: document.getElementById("regFullName").value.trim(),
        phone: document.getElementById("regPhone").value.trim(),
        emergencyName: document.getElementById("regEmergencyName").value.trim(),
        emergencyPhone: document.getElementById("regEmergencyPhone").value.trim(),
        bloodType: document.getElementById("regBloodType").value,
        fitness: document.getElementById("regFitness").value,
        healthNotes: document.getElementById("regHealthNotes").value.trim() || "Belirtilmedi"
    };
    saveStorage();
    updateAuthAndPointsUI();
    renderEvents();
    closeModal("eventRegModal");
    e.target.reset();
    showToast("Kayıt alındı 🎫");
    openTicketModal(activeRegEventId);
}

function openTicketModal(id) {
    const prof = getProfile();
    const ev = buildAllEvents().find(e => e.id === id);
    const reg = prof.registrations[id];
    if (!ev || !reg) return;
    const ver = prof.verifiedEvents.includes(id);
    setHTML("ticketContent",
        '<div class="ticket-box"><small>EcoQuest Katılım Belgesi</small>' +
        '<h3 style="color:var(--forest-dark);margin-top:4px;">' + ev.title + '</h3>' +
        '<div class="ticket-code">' + reg.code + '</div>' +
        '<div style="font-weight:700;color:' + (ver ? "#2e7d32" : "#8a6700") + '">' + (ver ? "✓ Kanıtlandı" : "⏳ Kanıt Bekliyor") + '</div>' +
        '<div class="ticket-details"><div><strong>Katılımcı:</strong> ' + reg.fullName + '</div><div><strong>Mekan:</strong> ' + ev.city + ' • ' + ev.venue + '</div></div></div>' +
        (ver
            ? '<div class="modal-footer"><button class="btn-dark" onclick="closeModal(\'eventTicketModal\')">Kapat</button></div>'
            : '<div class="verify-box"><label>Kod (+' + ev.pts + 'p)</label><input type="text" id="verifyCodeInput" placeholder="' + reg.code + '" />' +
            '<div class="modal-footer"><button type="button" class="btn-outline" onclick="cancelRegistration(\'' + id + '\')">İptal</button>' +
            '<button type="button" class="btn-dark" onclick="verifyEventAttendance(\'' + id + '\',' + ev.pts + ')">Onayla</button></div></div>')
    );
    openModal("eventTicketModal");
}

function verifyEventAttendance(id, pts) {
    const prof = getProfile();
    const reg = prof.registrations[id];
    const typed = (document.getElementById("verifyCodeInput")?.value || "").trim().toUpperCase();
    if (!reg || typed !== reg.code) { showToast("Kod eşleşmedi (" + (reg?.code || "") + ")."); return; }
    if (!prof.verifiedEvents.includes(id)) prof.verifiedEvents.push(id);
    saveStorage();
    updateAuthAndPointsUI();
    renderEvents();
    openTicketModal(id);
    showToast("+" + pts + " Puan 🎉");
}

function cancelRegistration(id) {
    const prof = getProfile();
    delete prof.registrations[id];
    prof.verifiedEvents = prof.verifiedEvents.filter(x => x !== id);
    saveStorage();
    updateAuthAndPointsUI();
    renderEvents();
    closeModal("eventTicketModal");
    showToast("Kayıt iptal edildi.");
}

function renderQuests() {
    const prof = getProfile();
    setHTML("questsGrid", DAILY_QUESTS.map(q => {
        const done = prof.completedQuests.includes(q.id);
        return '<div class="quest-card ' + (done ? "done" : "") + '"><div class="quest-top"><span class="quest-icon">' + q.icon + '</span><span class="pts-badge">+' + q.pts + ' Puan</span></div>' +
            '<div><h3>' + q.title + '</h3><p style="color:var(--text-muted);font-size:0.9rem;">' + q.desc + '</p></div>' +
            '<button class="' + (done ? "btn-dark" : "btn-lime") + '" onclick="toggleQuest(\'' + q.id + '\',' + q.pts + ')">' + (done ? "✓ Tamamlandı" : "Görevi Tamamla") + '</button></div>';
    }).join(""));
    setText("questProgressText", prof.completedQuests.length + " / " + DAILY_QUESTS.length + " Görev Tamamlandı");
    const fill = document.getElementById("questProgressFill");
    if (fill) fill.style.width = Math.round((prof.completedQuests.length / DAILY_QUESTS.length) * 100) + "%";
}

function toggleQuest(id, pts) {
    const prof = getProfile();
    const idx = prof.completedQuests.indexOf(id);
    if (idx === -1) { prof.completedQuests.push(id); showToast("+" + pts + "p ✅"); }
    else { prof.completedQuests.splice(idx, 1); }
    saveStorage();
    updateAuthAndPointsUI();
    renderQuests();
}

function switchDiscoverTab(sub) {
    document.querySelectorAll(".sub-tab").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".discover-panel").forEach(p => p.classList.remove("active"));
    document.querySelector('.sub-tab[data-sub="' + sub + '"]')?.classList.add("active");
    document.getElementById("discover-" + sub)?.classList.add("active");
}

function renderDiscover() {
    const prof = getProfile();
    setHTML("infoCardsGrid", INFO_CARDS.map(c =>
        '<div class="info-card"><span class="cat-badge" style="align-self:flex-start">' + c.tag + '</span><h3>' + c.title + '</h3><p>' + c.text + '</p></div>'
    ).join(""));
    setHTML("docsGrid", DOCUMENTARIES.map(d => {
        const w = prof.watchedDocs.includes(d.id);
        return '<div class="doc-card"><div class="quest-top"><span class="cat-badge">🎬 ' + d.duration + '</span><span class="pts-badge">+5 Puan</span></div>' +
            '<h3>' + d.title + '</h3><p>' + d.desc + '</p><div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            '<a href="' + d.url + '" target="_blank" rel="noopener" class="btn-outline" style="text-decoration:none;font-size:0.85rem;">YouTube\'da İzle</a>' +
            '<button class="' + (w ? "btn-dark" : "btn-lime") + '" onclick="markDocWatched(\'' + d.id + '\')">' + (w ? "✓ İzlendi" : "İzledim (+5p)") + '</button></div></div>';
    }).join(""));
}

function markDocWatched(id) {
    const prof = getProfile();
    if (!prof.watchedDocs.includes(id)) {
        prof.watchedDocs.push(id);
        saveStorage();
        updateAuthAndPointsUI();
        renderDiscover();
        showToast("+5p 🎬");
    }
}

function renderQuiz() {
    const prof = getProfile();
    if (quizIdx >= QUIZ_QUESTIONS.length) {
        setHTML("quizBox", '<h3>🎉 Test Tamamlandı!</h3><p style="margin:12px 0;">Toplam <strong>' + prof.quizScore + ' Puan</strong>.</p><button class="btn-dark" onclick="restartQuiz()">Tekrar Çöz</button>');
        return;
    }
    const q = QUIZ_QUESTIONS[quizIdx];
    setHTML("quizBox", '<div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span class="cat-badge">Soru ' + (quizIdx + 1) + ' / ' + QUIZ_QUESTIONS.length + '</span><span class="pts-badge">+1 Puan</span></div><h3>' + q.q + '</h3><div class="quiz-options">' +
        q.opts.map((o, i) => '<button class="quiz-opt-btn" onclick="answerQuiz(' + i + ',this)">' + o + '</button>').join("") + '</div>');
}

function answerQuiz(i, btn) {
    const prof = getProfile();
    const q = QUIZ_QUESTIONS[quizIdx];
    const btns = document.querySelectorAll(".quiz-opt-btn");
    btns.forEach(b => { b.disabled = true; });
    if (i === q.ans) {
        btn.classList.add("correct");
        if (!prof.quizAnswered.includes(quizIdx)) {
            prof.quizAnswered.push(quizIdx);
            prof.quizScore += 1;
            saveStorage();
            updateAuthAndPointsUI();
            showToast("+1p 🧠");
        }
    } else {
        btn.classList.add("wrong");
        if (btns[q.ans]) btns[q.ans].classList.add("correct");
    }
    setTimeout(() => { quizIdx += 1; renderQuiz(); }, 900);
}

function restartQuiz() { quizIdx = 0; renderQuiz(); }

function renderRecycleItem() {
    const it = RECYCLE_ITEMS[gameIdx % RECYCLE_ITEMS.length];
    setText("gameItemEmoji", it.emoji);
    setText("gameItemName", it.name);
    setText("gameScoreLabel", "Doğru: " + gameCorrect + " / 5");
}

function checkRecycle(bin) {
    const prof = getProfile();
    const it = RECYCLE_ITEMS[gameIdx % RECYCLE_ITEMS.length];
    const fb = document.getElementById("gameFeedback");
    if (bin === it.bin) {
        gameCorrect = Math.min(5, gameCorrect + 1);
        if (fb) { fb.style.color = "#2e7d32"; fb.textContent = "✅ Doğru kutu!"; }
        if (gameCorrect === 5 && !prof.recycleCompleted) {
            prof.recycleCompleted = true;
            saveStorage();
            updateAuthAndPointsUI();
            showToast("+5p ♻️");
        }
    } else if (fb) {
        fb.style.color = "#c62828";
        fb.textContent = "❌ Yanlış kutu!";
    }
    gameIdx += 1;
    renderRecycleItem();
}

function renderCommunity() {
    const prof = getProfile();
    setHTML("clubsGrid", CLUBS.map(c => {
        const j = prof.joinedClubs.includes(c.id);
        return '<div class="club-card"><div><h3>' + c.name + '</h3><p style="font-size:0.86rem;color:var(--text-muted);">' + c.desc + '</p><small style="color:var(--forest-dark);font-weight:600;">👥 ' + (c.members + (j ? 1 : 0)) + ' Üye • +5 Puan</small></div>' +
            '<button class="' + (j ? "btn-dark" : "btn-lime") + '" onclick="toggleClub(\'' + c.id + '\')">' + (j ? "✓ Üyesin" : "Katıl") + '</button></div>';
    }).join(""));
    setHTML("feedList", appState.posts.map(p =>
        '<div class="post-card"><div class="post-meta"><strong>🌿 ' + p.author + '</strong><span>' + p.time + '</span></div><p>' + p.text + '</p></div>'
    ).join(""));
}

function toggleClub(id) {
    const prof = getProfile();
    const idx = prof.joinedClubs.indexOf(id);
    if (idx === -1) { prof.joinedClubs.push(id); showToast("+5p 🤝"); }
    else { prof.joinedClubs.splice(idx, 1); }
    saveStorage();
    updateAuthAndPointsUI();
    renderCommunity();
}

function addCommunityPost() {
    const inp = document.getElementById("postInput");
    const txt = (inp?.value || "").trim();
    if (!txt) return;
    const acc = getCurrentAccount();
    appState.posts.unshift({ author: acc ? acc.name : "Misafir Doğa Sever", time: "Az önce", text: txt });
    inp.value = "";
    saveStorage();
    renderCommunity();
    showToast("Paylaşıldı 💬");
}

function renderDashboard() {
    const prof = getProfile();
    const pts = calculatePoints();
    const rank = getRank(pts.total);
    const acc = getCurrentAccount();
    const av = document.getElementById("dashAvatar");
    if (av) av.innerHTML = prof.profilePhoto ? '<img src="' + prof.profilePhoto + '" alt="Profil" />' : (prof.avatar || "🌿");
    setText("dashUserName", acc ? acc.name : "Misafir Doğa Sever");
    setText("dashUserEmail", acc ? (acc.email + " • Kişisel Hesap") : "Misafir mod • Giriş yap veya üye ol");

    const logoutBtn = document.getElementById("dashLogoutBtn");
    if (logoutBtn) logoutBtn.style.display = acc ? "inline-block" : "none";

    const regIds = Object.keys(prof.registrations);
    setText("dashRank", rank.badge);
    setText("dashPoints", pts.total);
    setText("dashEventsCount", regIds.length + " / " + prof.verifiedEvents.length);
    setText("dashQuestsClubs", prof.completedQuests.length + " / " + prof.joinedClubs.length);

    document.querySelectorAll(".avatar-btn").forEach(b => {
        b.classList.toggle("active", b.textContent.trim() === prof.avatar);
    });

    setVal("profName", acc ? acc.name : "");
    setVal("profEmail", acc ? acc.email : "");
    setVal("profPhone", prof.profileInfo.phone);
    setVal("profCity", prof.profileInfo.city);
    setVal("profBio", prof.profileInfo.bio);

    const allEv = buildAllEvents();
    setHTML("dashEventsList", regIds.length ? regIds.map(id => {
        const ev = allEv.find(x => x.id === id);
        const reg = prof.registrations[id];
        if (!ev || !reg) return "";
        const ver = prof.verifiedEvents.includes(id);
        return '<li><div><strong>' + ev.title + '</strong><br/><small style="color:var(--text-muted)">' + reg.code + ' • ' + (ver ? "✓ Kanıtlandı" : "⏳ Bekliyor") + '</small></div>' +
            '<button class="btn-outline-sm" onclick="openTicketModal(\'' + id + '\')">' + (ver ? "Belge" : "Kanıtla") + '</button></li>';
    }).join("") : "<li>Henüz etkinlik kaydın yok.</li>");

    const acts = [];
    prof.completedQuests.forEach(id => {
        const q = DAILY_QUESTS.find(x => x.id === id);
        if (q) acts.push('<li><span>✅ ' + q.title + '</span><strong>+' + q.pts + 'p</strong></li>');
    });
    prof.joinedClubs.forEach(id => {
        const c = CLUBS.find(x => x.id === id);
        if (c) acts.push('<li><span>🤝 ' + c.name + '</span><strong>+5p</strong></li>');
    });
    setHTML("dashActivityList", acts.length ? acts.join("") : "<li>Henüz tamamlanan görev veya kulüp yok.</li>");
}

function openProfileModal() { updateAuthAndPointsUI(); openModal("profileModal"); }
function openCreateEventModal() { openModal("createEventModal"); }

function submitNewEvent(e) {
    e.preventDefault();
    const prof = getProfile();
    prof.customEvents.unshift({
        id: "custom-" + Date.now(),
        title: document.getElementById("newEvTitle").value.trim(),
        city: document.getElementById("newEvCity").value,
        venue: document.getElementById("newEvVenue").value.trim(),
        cat: document.getElementById("newEvCat").value,
        date: document.getElementById("newEvDate").value,
        pts: 40,
        participants: 1,
        img: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80"
    });
    saveStorage();
    updateAuthAndPointsUI();
    renderEvents();
    closeModal("createEventModal");
    e.target.reset();
    showToast("Etkinlik yayınlandı (+40 Puan) 🎉");
}

function setAvatar(emoji) {
    const prof = getProfile();
    prof.avatar = emoji;
    prof.profilePhoto = "";
    saveStorage();
    renderDashboard();
    showToast("Avatar " + emoji + " oldu.");
}

function uploadProfilePhoto(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
            const maxSide = 320;
            let w = img.width;
            let h = img.height;
            if (w > h && w > maxSide) { h = Math.round((h * maxSide) / w); w = maxSide; }
            else if (h > maxSide) { w = Math.round((w * maxSide) / h); h = maxSide; }
            const canvas = document.createElement("canvas");
            canvas.width = w;
            canvas.height = h;
            canvas.getContext("2d").drawImage(img, 0, 0, w, h);
            getProfile().profilePhoto = canvas.toDataURL("image/jpeg", 0.82);
            saveStorage();
            renderDashboard();
            showToast("Profil fotoğrafı güncellendi 📷");
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

function saveProfileInfo(e) {
    e.preventDefault();
    const name = document.getElementById("profName").value.trim();
    const email = document.getElementById("profEmail").value.trim().toLowerCase();
    const info = {
        phone: document.getElementById("profPhone").value.trim(),
        city: document.getElementById("profCity").value,
        bio: document.getElementById("profBio").value.trim()
    };
    const acc = getCurrentAccount();
    if (!acc) {
        appState.guest.profileInfo = info;
        saveStorage();
        showToast("Misafir profil notu kaydedildi. Kalıcı hesap için Üye Ol'a bas.");
        return;
    }
    if (email !== acc.email && appState.accounts.some(a => a.email === email)) {
        showToast("Bu e-posta başka bir hesaba ait.");
        return;
    }
    const oldEmail = acc.email;
    acc.name = name;
    if (email !== oldEmail) {
        appState.users[email] = Object.assign(emptyProfile(), appState.users[oldEmail] || {});
        delete appState.users[oldEmail];
        acc.email = email;
        appState.currentUserEmail = email;
    }
    if (!appState.users[email]) appState.users[email] = emptyProfile();
    appState.users[email].profileInfo = info;
    saveStorage();
    updateAuthAndPointsUI();
    renderDashboard();
    showToast("Profil bilgileri kaydedildi 🌿");
}

function resetProgress() {
    if (!confirm("İlerleme sıfırlansın mı?")) return;
    const acc = getCurrentAccount();
    if (acc) appState.users[acc.email] = emptyProfile();
    else appState.guest = emptyProfile();
    quizIdx = 0;
    gameIdx = 0;
    gameCorrect = 0;
    saveStorage();
    updateAuthAndPointsUI();
    renderAll();
    closeModal("profileModal");
    showToast("İlerleme sıfırlandı.");
}

function renderAll() {
    renderEvents();
    renderQuests();
    renderDiscover();
    renderQuiz();
    renderRecycleItem();
    renderCommunity();
    renderDashboard();
}

document.addEventListener("DOMContentLoaded", function () {
    loadStorage();
    populateSelects();
    renderCities();
    updateAuthAndPointsUI();
    renderAll();
});