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

const menu = document.getElementById("menu");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
const closeBtn = document.getElementById("close");
async function menuYukle() {

    const snapshot = await getDocs(collection(db,"urunler"));

    const kategoriler = {};

    snapshot.forEach(doc=>{

        const urun = doc.data();

        if(!kategoriler[urun.kategori]){
            kategoriler[urun.kategori]=[];
        }

        kategoriler[urun.kategori].push(urun);

    });

    menu.innerHTML="";

    for(const kategori in kategoriler){

        const card=document.createElement("section");
        card.className="category";

        card.innerHTML=`<h2>${kategori}</h2>`;

        kategoriler[kategori].forEach(urun=>{

            const item=document.createElement("div");
            item.className="item";

            item.innerHTML=`
                <div class="item-info">
                    <h3>${urun.ad}</h3>
                    <div class="price">${urun.fiyat} ₺</div>
                </div>

                <button class="detail-btn">Besin Bilgileri</button>
            `;

            item.querySelector(".detail-btn").onclick=()=>{

 modalBody.innerHTML = `
<h2>${urun.ad}</h2>

<h3>İçerik</h3>
<p>${urun.icerik}</p>

<h3>Alerjen</h3>
<p>${urun.alerjen}</p>

<h3>Besin Değerleri</h3>

<ul>
<li>Kalori: ${urun.kalori}</li>
<li>Protein: ${urun.protein}</li>
<li>Karbonhidrat: ${urun.karbonhidrat}</li>
<li>Yağ: ${urun.yag}</li>
<li>Lif: ${urun.lif}</li>
<li>Tuz: ${urun.tuz}</li>
</ul>
`;

modal.style.display = "flex";

            };

            card.appendChild(item);

        });

        menu.appendChild(card);

    }

}
closeBtn.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if (e.target == modal) {
        modal.style.display = "none";
    }
};
menuYukle();
