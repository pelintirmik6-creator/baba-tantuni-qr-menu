import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    deleteDoc,
    updateDoc,
    doc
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
const loginBox = document.getElementById("loginBox");
const adminPanel = document.getElementById("adminPanel");
const girisBtn = document.getElementById("girisBtn");
const sifre = document.getElementById("sifre");

// Form
const form = document.getElementById("urunForm");
const urunlerDiv = document.getElementById("urunler");

// Modal
const editModal = document.getElementById("editModal");
const kapat = document.getElementById("kapat");

// Düzenleme alanları
const eAd = document.getElementById("eAd");
const eKategori = document.getElementById("eKategori");
const eFiyat = document.getElementById("eFiyat");

const eIcerik = document.getElementById("eIcerik");
const eAlerjen = document.getElementById("eAlerjen");

const eKalori = document.getElementById("eKalori");
const eProtein = document.getElementById("eProtein");
const eKarbonhidrat = document.getElementById("eKarbonhidrat");
const eYag = document.getElementById("eYag");
const eLif = document.getElementById("eLif");
const eTuz = document.getElementById("eTuz");
const eResim = document.getElementById("eResim");
const eDomuz = document.getElementById("eDomuz");
const eAlkol = document.getElementById("eAlkol");
// Düzenlenen ürünün ID'si
let secilenID = "";

async function listele() {

    urunlerDiv.innerHTML = "";

    const snapshot = await getDocs(collection(db, "menu"));
    const urunler = [];

snapshot.forEach((item) => {
    urunler.push(item.data());
});

document.getElementById("toplamUrun").innerText = urunler.length;

const kategoriler = [...new Set(urunler.map(x => x.kategori))];
document.getElementById("kategoriSayisi").innerText = kategoriler.length;

const toplamFiyat = urunler.reduce((t, x) => t + Number(x.fiyat), 0);

document.getElementById("ortalamaFiyat").innerText =
Math.round(toplamFiyat / urunler.length) + " ₺";
const aktifUrunler = urunler.filter(x => x.aktif !== false);

document.getElementById("aktifUrun").innerText =
aktifUrunler.length;

    snapshot.forEach((item) => {

        const urun = item.data();

        const kart = document.createElement("div");
        kart.className = "urun";

  kart.innerHTML = `
<div style="display:flex;align-items:center;justify-content:space-between;width:100%;">

    <div style="display:flex;align-items:center;gap:15px;">

        <img
        src="${urun.resim || 'logo.jpeg'}"
        style="
        width:80px;
        height:80px;
        object-fit:cover;
        border-radius:12px;
        border:1px solid #ddd;
        ">

        <div>
            <h3>${urun.ad}</h3>
            <p>${urun.kategori}</p>
            <strong>${urun.fiyat} ₺</strong>
        </div>

    </div>

    <div style="display:flex;gap:10px;">

    <button class="duzenleBtn">✏️ Düzenle</button>

    <button class="aktifBtn">
        ${urun.aktif === false ? "🟢 Yayınla" : "🔴 Gizle"}
    </button>

    <button class="silBtn">🗑️ Sil</button>

</div>

</div>
`;

        // Sil// Gizle / Göster
kart.querySelector(".aktifBtn").onclick = async () => {

    await updateDoc(doc(db, "menu", item.id), {
        aktif: urun.aktif === false
    });

    listele();

};
        kart.querySelector(".silBtn").onclick = async () => {

            if (!confirm("Bu ürün silinsin mi?")) return;

            await deleteDoc(doc(db, "menu", item.id));

            listele();

        };

        // Düzenle
        kart.querySelector(".duzenleBtn").onclick = () => {

            secilenID = item.id;

            eAd.value = urun.ad || "";
            eKategori.value = urun.kategori || "";
            eFiyat.value = urun.fiyat || 0;

            eIcerik.value = urun.icerik || "";
            eAlerjen.value = urun.alerjen || "";

            eKalori.value = urun.kalori || "";
            eProtein.value = urun.protein || "";
            eKarbonhidrat.value = urun.karbonhidrat || "";
            eYag.value = urun.yag || "";
            eLif.value = urun.lif || "";
            eTuz.value = urun.tuz || "";
            eResim.value = urun.resim || "";
            eDomuz.value = urun.domuz || "Hayır";
eAlkol.value = urun.alkol || "Hayır";

            editModal.style.display = "flex";

        };

        urunlerDiv.appendChild(kart);

    });

}
// Yeni ürün ekle
form.onsubmit = async (e) => {

    e.preventDefault();

    const ad = document.getElementById("ad").value;
    const kategori = document.getElementById("kategori").value;
    const fiyat = Number(document.getElementById("fiyat").value);
    const sira = Number(document.getElementById("sira").value);
    const resim = "images/" + document.getElementById("resim").value;

await addDoc(collection(db, "menu"), {

    ad: ad,
    kategori: kategori,
    fiyat: fiyat,

    icerik: document.getElementById("icerik").value,
    alerjen: document.getElementById("alerjen").value,

    kalori: document.getElementById("kalori").value,
    protein: document.getElementById("protein").value,
    karbonhidrat: document.getElementById("karbonhidrat").value,
    yag: document.getElementById("yag").value,
    lif: document.getElementById("lif").value,
    tuz: document.getElementById("tuz").value,
domuz: document.getElementById("domuz").value,
alkol: document.getElementById("alkol").value,domuz: eDomuz.value,
    resim: resim,

    aktif: true,
    sira: sira

});

    form.reset();

    listele();

};

// Düzenleme penceresini kapat
kapat.onclick = () => {

    editModal.style.display = "none";

};// Kaydet
document.getElementById("kaydetBtn").onclick = async () => {

    if (secilenID === "") {
        alert("Lütfen önce bir ürün seçin.");
        return;
    }

    await updateDoc(doc(db, "menu", secilenID), {

        ad: eAd.value,
        kategori: eKategori.value,
        fiyat: Number(eFiyat.value),

        icerik: eIcerik.value,
        alerjen: eAlerjen.value,

        kalori: eKalori.value,
        protein: eProtein.value,
        karbonhidrat: eKarbonhidrat.value,
        yag: eYag.value,
        lif: eLif.value,
        tuz: eTuz.value,

        domuz: eDomuz.value,
alkol: eAlkol.value,
resim: eResim.value
        
        });
    editModal.style.display = "none";

    alert("Ürün başarıyla güncellendi.");

    listele();

};

// Sayfa açılınca ürünleri yükle
listele();

girisBtn.onclick = () => {

    if (sifre.value !== "123456") {

        alert("Şifre yanlış");

        return;

    }

    loginBox.style.display = "none";

    adminPanel.style.display = "block";

    listele();

};const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
    const kelime = searchInput.value.toLowerCase();

    document.querySelectorAll(".urun").forEach((kart) => {
        const yazi = kart.innerText.toLowerCase();

        if (yazi.includes(kelime)) {
            kart.style.display = "flex";
        } else {
            kart.style.display = "none";
        }
    });
});