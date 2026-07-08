import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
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

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const saveBtn = document.getElementById("saveBtn");

const loginBox = document.querySelector(".login-box");
const panel = document.getElementById("panel");

loginBtn.onclick = () => {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "admin" && password === "123456"){

        loginBox.style.display = "none";
        panel.style.display = "block";

    }else{

        alert("Kullanıcı adı veya şifre yanlış!");

    }

};

logoutBtn.onclick = () => {

    panel.style.display = "none";
    loginBox.style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

};saveBtn.onclick = async () => {

    const urun = {
        ad: document.getElementById("ad").value,
        kategori: document.getElementById("kategori").value,
        fiyat: document.getElementById("fiyat").value,
        kalori: document.getElementById("kalori").value,
        protein: document.getElementById("protein").value,
        karbonhidrat: document.getElementById("karbonhidrat").value,
        yag: document.getElementById("yag").value,
        lif: document.getElementById("lif").value,
        tuz: document.getElementById("tuz").value,
        alerjen: document.getElementById("alerjen").value,
        icerik: document.getElementById("icerik").value
    };

    await addDoc(collection(db, "urunler"), urun);

    alert("Ürün başarıyla eklendi!");

    document.getElementById("ad").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("fiyat").value = "";
    document.getElementById("kalori").value = "";
    document.getElementById("protein").value = "";
    document.getElementById("karbonhidrat").value = "";
    document.getElementById("yag").value = "";
    document.getElementById("lif").value = "";
    document.getElementById("tuz").value = "";
    document.getElementById("alerjen").value = "";
    document.getElementById("icerik").value = "";

    urunleriListele();

};

async function urunleriListele() {

    const tablo = document.getElementById("urunTablo");

    if (!tablo) return;

    tablo.innerHTML = `
        <tr>
            <th>Ürün</th>
            <th>Kategori</th>
            <th>Fiyat</th>
            <th>İşlem</th>
        </tr>
    `;

    const querySnapshot = await getDocs(collection(db, "urunler"));    querySnapshot.forEach((docSnap) => {

        const veri = docSnap.data();

        tablo.innerHTML += `
        <tr>
            <td>${veri.ad}</td>
            <td>${veri.kategori}</td>
            <td>${veri.fiyat} ₺</td>
            <td>
                <button class="silBtn" onclick="silUrun('${docSnap.id}')">
                    Sil
                </button>
            </td>
        </tr>
        `;

    });

}

window.silUrun = async function(id){

    if(confirm("Bu ürün silinsin mi?")){

        await deleteDoc(doc(db, "urunler", id));

        urunleriListele();

    }

}

urunleriListele();