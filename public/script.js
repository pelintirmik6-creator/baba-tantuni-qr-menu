import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDtH2uyFtAdo4PkmP2WULy4NPae089r7m8",
    authDomain: "baba-tantuni-qr-menu-56561.firebaseapp.com",
    projectId: "baba-tantuni-qr-menu-56561",
    storageBucket: "baba-tantuni-qr-menu-56561.firebasestorage.app",
    messagingSenderId: "251937341343",
    appId: "1:251937341343:web:4d0d1d7751d1f7aa7247aa"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const menuDiv = document.getElementById("menu");
const searchInput = document.getElementById("search");
const kategoriDiv = document.getElementById("kategoriler");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.getElementById("close");

let tumUrunler = [];
async function menuYukle() {

    const snapshot = await getDocs(collection(db, "menu"));

    tumUrunler = [];

    snapshot.forEach((item) => {

        const urun = item.data();

        if (urun.aktif === false) return;

        tumUrunler.push(urun);

    });

    menuyuGoster(tumUrunler);

}

   function menuyuGoster(liste){

     kategoriDiv.innerHTML = "";
    menuDiv.innerHTML = "";

    const kategoriler = {};
    const kategoriSirasi = [
    "Tantuni",
    "Çiğköfte",
    "Çorbalar",
    "Ev Yemekleri",
    "Kahvaltı",
    "Atıştırmalık",
    "Tatlı",
    "İçecek"
];

   liste.forEach((urun) => {

    if (!kategoriler[urun.kategori]) {
        kategoriler[urun.kategori] = [];
    }

    kategoriler[urun.kategori].push(urun);

});
const tumBtn = document.createElement("button");
tumBtn.className = "kategori-btn";
tumBtn.innerText = "Tümü";

tumBtn.onclick = () => {
    menuyuGoster(tumUrunler);
};

kategoriDiv.appendChild(tumBtn);
for (const kategori of kategoriSirasi) {

    if (!kategoriler[kategori]) continue;

    const btn = document.createElement("button");
    btn.className = "kategori-btn";
    btn.innerText = kategori;

    btn.onclick = () => {
        menuyuGoster(kategoriler[kategori]);
    };

    kategoriDiv.appendChild(btn);

}
    for (const kategori of kategoriSirasi) {

    if (!kategoriler[kategori]) continue;

        const card = document.createElement("section");
        card.className = "category";

        card.innerHTML = `
            <div class="category-title">${kategori}</div>
        `;
kategoriler[kategori].sort((a, b) => a.sira - b.sira);
        kategoriler[kategori].forEach((urun) => {

            const item = document.createElement("div");
            item.className = "item";            item.innerHTML = `
                ${urun.resim ? `<img src="${urun.resim}" class="urun-resim">` : ""}

                <div class="item-info">
                    <h3>${urun.ad}</h3>
                    <div class="price">${urun.fiyat} ₺</div>
                </div>

                <button class="detail-btn">
                    Besin Bilgileri
                </button>
            `;

            item.querySelector(".detail-btn").onclick = () => {

                modalBody.innerHTML = `
                    <h2>${urun.ad}</h2>

                    <h3>İçerik</h3>
                    <p>${urun.icerik || "-"}</p>

                    <h3>Alerjen</h3>
                    <p>${urun.alerjen || "-"}</p>

              <h3>Besin Değerleri</h3>

<div class="nutrition">

<p>🔥 <strong>Kalori:</strong> ${urun.kalori}</p>

<p>🥩 <strong>Protein:</strong> ${urun.protein}</p>

<p>🍞 <strong>Karbonhidrat:</strong> ${urun.karbonhidrat}</p>

<p>🧈 <strong>Yağ:</strong> ${urun.yag}</p>

<p>🌾 <strong>Lif:</strong> ${urun.lif}</p>

<p>🧂 <strong>Tuz:</strong> ${urun.tuz || "-"}</p>

<p>🐷 <strong>Domuz Ürünü:</strong> ${urun.domuz || "Hayır"}</p>

<p>🍺 <strong>Alkol:</strong> ${urun.alkol || "Hayır"}</p>

</div>
                `;

                modal.style.display = "block";

            };

            card.appendChild(item);        });

        menuDiv.appendChild(card);

    }

}

// Arama
searchInput.addEventListener("input", () => {

    const ara = searchInput.value.toLowerCase();

    const filtre = tumUrunler.filter((urun) =>
        urun.ad.toLowerCase().includes(ara)
    );

    menuyuGoster(filtre);

});

// Modal Kapat
closeBtn.onclick = () => {

    modal.style.display = "none";

};

window.onclick = (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

};

// Menü Yükle
menuYukle();
