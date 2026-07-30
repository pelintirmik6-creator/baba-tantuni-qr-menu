import { db } from "./firebase.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const menu = [

  // =========================
  // TANTUNİ
  // =========================

  {
    kategori: "Tantuni",
    ad: "Tavuk Dürüm",
    fiyat: 180,
    icerik: "Lavaş, tavuk tantuni, domates, soğan, maydanoz",
    alerjen: "Gluten",
    kalori: "620 kcal",
    protein: "34 g",
    karbonhidrat: "47 g",
    yag: "28 g",
    lif: "4 g",
    tuz: "2.1 g",
    resim: "",
    aktif: true,
    sira: 1
  },

  {
    kategori: "Tantuni",
    ad: "Tavuk Ekmek",
    fiyat: 180,
    icerik: "Ekmek, tavuk tantuni, domates, soğan, maydanoz",
    alerjen: "Gluten",
    kalori: "650 kcal",
    protein: "35 g",
    karbonhidrat: "55 g",
    yag: "26 g",
    lif: "4 g",
    tuz: "2.3 g",
    resim: "",
    aktif: true,
    sira: 2
  },

  {
    kategori: "Tantuni",
    ad: "Yoğurtlu Tavuk Tantuni",
    fiyat: 220,
    icerik: "Tavuk tantuni, yoğurt, lavaş, domates, soğan",
    alerjen: "Süt, Gluten",
    kalori: "710 kcal",
    protein: "42 g",
    karbonhidrat: "49 g",
    yag: "35 g",
    lif: "4 g",
    tuz: "2.4 g",
    resim: "",
    aktif: true,
    sira: 3
  },

  {
    kategori: "Tantuni",
    ad: "Kaşarlı Tavuk Dürüm",
    fiyat: 190,
    icerik: "Lavaş, tavuk tantuni, kaşar peyniri, domates, soğan",
    alerjen: "Süt, Gluten",
    kalori: "760 kcal",
    protein: "41 g",
    karbonhidrat: "50 g",
    yag: "39 g",
    lif: "4 g",
    tuz: "2.6 g",
    resim: "",
    aktif: true,
    sira: 4
  },

  {
    kategori: "Tantuni",
    ad: "Pilav Üstü Tavuk Tantuni",
    fiyat: 300,
    icerik: "Tavuk tantuni, pirinç pilavı, domates, biber",
    alerjen: "Yok",
    kalori: "890 kcal",
    protein: "46 g",
    karbonhidrat: "74 g",
    yag: "42 g",
    lif: "3 g",
    tuz: "2.5 g",
    resim: "",
    aktif: true,
    sira: 5
  },

  {
    kategori: "Tantuni",
    ad: "Et Dürüm",
    fiyat: 280,
    icerik: "Dana eti, lavaş, domates, soğan, maydanoz",
    alerjen: "Gluten",
    kalori: "760 kcal",
    protein: "39 g",
    karbonhidrat: "48 g",
    yag: "42 g",
    lif: "4 g",
    tuz: "2.4 g",
    resim: "",
    aktif: true,
    sira: 6
  },

  {
    kategori: "Tantuni",
    ad: "Et Ekmek",
    fiyat: 280,
    icerik: "Dana tantuni, ekmek, domates, soğan, maydanoz",
    alerjen: "Gluten",
    kalori: "790 kcal",
    protein: "40 g",
    karbonhidrat: "58 g",
    yag: "40 g",
    lif: "4 g",
    tuz: "2.6 g",
    resim: "",
    aktif: true,
    sira: 7
  },

  {
    kategori: "Tantuni",
    ad: "Yoğurtlu Et Tantuni",
    fiyat: 300,
    icerik: "Dana tantuni, yoğurt, lavaş, domates, soğan",
    alerjen: "Süt, Gluten",
    kalori: "860 kcal",
    protein: "46 g",
    karbonhidrat: "52 g",
    yag: "48 g",
    lif: "4 g",
    tuz: "2.7 g",
    resim: "",
    aktif: true,
    sira: 8
  },

  {
    kategori: "Tantuni",
    ad: "Kaşarlı Et Dürüm",
    fiyat: 290,
    icerik: "Dana tantuni, kaşar peyniri, lavaş, domates, soğan",
    alerjen: "Süt, Gluten",
    kalori: "910 kcal",
    protein: "49 g",
    karbonhidrat: "53 g",
    yag: "54 g",
    lif: "4 g",
    tuz: "2.8 g",
    resim: "",
    aktif: true,
    sira: 9
  },

  {
    kategori: "Tantuni",
    ad: "Pilav Üstü Et Tantuni",
    fiyat: 400,
    icerik: "Dana tantuni, pirinç pilavı, domates, biber",
    alerjen: "Yok",
    kalori: "980 kcal",
    protein: "51 g",
    karbonhidrat: "76 g",
    yag: "56 g",
    lif: "3 g",
    tuz: "2.9 g",
    resim: "",
    aktif: true,
    sira: 10
  },  // =========================
  // ÇORBALAR
  // =========================

  {
    kategori: "Çorbalar",
    ad: "Mercimek Çorbası",
    fiyat: 90,
    icerik: "Kırmızı mercimek, soğan, havuç, tereyağı, baharatlar",
    alerjen: "Süt",
    kalori: "180 kcal",
    protein: "8 g",
    karbonhidrat: "24 g",
    yag: "6 g",
    lif: "5 g",
    tuz: "1.4 g",
    resim: "",
    aktif: true,
    sira: 11
  },

  {
    kategori: "Çorbalar",
    ad: "Tavuk Suyu Çorbası",
    fiyat: 100,
    icerik: "Tavuk suyu, didiklenmiş tavuk eti, şehriye",
    alerjen: "Gluten",
    kalori: "210 kcal",
    protein: "14 g",
    karbonhidrat: "18 g",
    yag: "8 g",
    lif: "1 g",
    tuz: "1.6 g",
    resim: "",
    aktif: true,
    sira: 12
  },

  // =========================
  // EV YEMEKLERİ
  // =========================

  {
    kategori: "Ev Yemekleri",
    ad: "Pirinç Pilavı",
    fiyat: 90,
    icerik: "Pirinç, tereyağı, sıvı yağ",
    alerjen: "Süt",
    kalori: "360 kcal",
    protein: "6 g",
    karbonhidrat: "68 g",
    yag: "7 g",
    lif: "1 g",
    tuz: "0.8 g",
    resim: "",
    aktif: true,
    sira: 13
  },

  {
    kategori: "Ev Yemekleri",
    ad: "Kuru Fasulye",
    fiyat: 120,
    icerik: "Kuru fasulye, domates salçası, soğan",
    alerjen: "Yok",
    kalori: "340 kcal",
    protein: "18 g",
    karbonhidrat: "42 g",
    yag: "10 g",
    lif: "12 g",
    tuz: "1.5 g",
    resim: "",
    aktif: true,
    sira: 14
  },

  {
    kategori: "Ev Yemekleri",
    ad: "Nohut",
    fiyat: 120,
    icerik: "Nohut, domates salçası, soğan",
    alerjen: "Yok",
    kalori: "330 kcal",
    protein: "16 g",
    karbonhidrat: "45 g",
    yag: "9 g",
    lif: "11 g",
    tuz: "1.4 g",
    resim: "",
    aktif: true,
    sira: 15
  },

  {
    kategori: "Ev Yemekleri",
    ad: "Sulu Köfte",
    fiyat: 150,
    icerik: "Dana kıyma, patates, havuç, domates sosu",
    alerjen: "Gluten",
    kalori: "420 kcal",
    protein: "24 g",
    karbonhidrat: "28 g",
    yag: "21 g",
    lif: "4 g",
    tuz: "1.8 g",
    resim: "",
    aktif: true,
    sira: 16
  },

  // =========================
  // KAHVALTI
  // =========================

  {
    kategori: "Kahvaltı",
    ad: "Kahvaltı Tabağı",
    fiyat: 120,
    icerik: "Peynir çeşitleri, zeytin, domates, salatalık, reçel, bal",
    alerjen: "Süt",
    kalori: "650 kcal",
    protein: "24 g",
    karbonhidrat: "48 g",
    yag: "39 g",
    lif: "5 g",
    tuz: "2.3 g",
    resim: "",
    aktif: true,
    sira: 17
  },

  {
    kategori: "Kahvaltı",
    ad: "Kaşarlı Tost",
    fiyat: 100,
    icerik: "Tost ekmeği, kaşar peyniri",
    alerjen: "Süt, Gluten",
    kalori: "520 kcal",
    protein: "20 g",
    karbonhidrat: "42 g",
    yag: "28 g",
    lif: "2 g",
    tuz: "1.8 g",
    resim: "",
    aktif: true,
    sira: 18
  },

  {
    kategori: "Kahvaltı",
    ad: "Sucuk Kaşarlı Tost",
    fiyat: 120,
    icerik: "Tost ekmeği, sucuk, kaşar peyniri",
    alerjen: "Süt, Gluten",
    kalori: "680 kcal",
    protein: "28 g",
    karbonhidrat: "44 g",
    yag: "42 g",
    lif: "2 g",
    tuz: "2.6 g",
    resim: "",
    aktif: true,
    sira: 19
  },

  {
    kategori: "Kahvaltı",
    ad: "Karışık Tost",
    fiyat: 140,
    icerik: "Kaşar peyniri, sucuk, salam, tost ekmeği",
    alerjen: "Süt, Gluten",
    kalori: "720 kcal",
    protein: "31 g",
    karbonhidrat: "45 g",
    yag: "46 g",
    lif: "2 g",
    tuz: "2.9 g",
    resim: "",
    aktif: true,
    sira: 20
  },

  {
    kategori: "Kahvaltı",
    ad: "Patates Kızartması",
    fiyat: 100,
    icerik: "Patates, sıvı yağ, tuz",
    alerjen: "Yok",
    kalori: "430 kcal",
    protein: "5 g",
    karbonhidrat: "52 g",
    yag: "22 g",
    lif: "5 g",
    tuz: "1.2 g",
    resim: "",
    aktif: true,
    sira: 21
  },  // =========================
  // ATIŞTIRMALIK
  // =========================

  {
    kategori: "Atıştırmalık",
    ad: "İçli Köfte",
    fiyat: 90,
    icerik: "İnce bulgur, dana kıyma, soğan, ceviz, baharatlar",
    alerjen: "Gluten, Ceviz",
    kalori: "290 kcal",
    protein: "12 g",
    karbonhidrat: "28 g",
    yag: "14 g",
    lif: "4 g",
    tuz: "1.3 g",
    resim: "",
    aktif: true,
    sira: 22
  },

  // =========================
  // TATLI
  // =========================

  {
    kategori: "Tatlı",
    ad: "Katmer",
    fiyat: 150,
    icerik: "Yufka, Antep fıstığı, kaymak, tereyağı",
    alerjen: "Gluten, Süt, Antep Fıstığı",
    kalori: "820 kcal",
    protein: "14 g",
    karbonhidrat: "72 g",
    yag: "54 g",
    lif: "4 g",
    tuz: "0.8 g",
    resim: "",
    aktif: true,
    sira: 23
  },

  // =========================
  // İÇECEKLER
  // =========================

  {
    kategori: "İçecek",
    ad: "Su",
    fiyat: 15,
    icerik: "Doğal kaynak suyu",
    alerjen: "Yok",
    kalori: "0 kcal",
    protein: "0 g",
    karbonhidrat: "0 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0 g",
    resim: "",
    aktif: true,
    sira: 24
  },

  {
    kategori: "İçecek",
    ad: "Ayran (Büyük)",
    fiyat: 40,
    icerik: "Yoğurt, su, tuz",
    alerjen: "Süt",
    kalori: "95 kcal",
    protein: "5 g",
    karbonhidrat: "6 g",
    yag: "5 g",
    lif: "0 g",
    tuz: "1 g",
    resim: "",
    aktif: true,
    sira: 25
  },

  {
    kategori: "İçecek",
    ad: "Ayran (Küçük)",
    fiyat: 30,
    icerik: "Yoğurt, su, tuz",
    alerjen: "Süt",
    kalori: "65 kcal",
    protein: "3 g",
    karbonhidrat: "4 g",
    yag: "3 g",
    lif: "0 g",
    tuz: "0.7 g",
    resim: "",
    aktif: true,
    sira: 26
  },

  {
    kategori: "İçecek",
    ad: "Coca Cola",
    fiyat: 60,
    icerik: "Gazlı içecek",
    alerjen: "Yok",
    kalori: "139 kcal",
    protein: "0 g",
    karbonhidrat: "35 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0.02 g",
    resim: "",
    aktif: true,
    sira: 27
  },

  {
    kategori: "İçecek",
    ad: "Fanta",
    fiyat: 60,
    icerik: "Portakallı gazlı içecek",
    alerjen: "Yok",
    kalori: "145 kcal",
    protein: "0 g",
    karbonhidrat: "36 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0.03 g",
    resim: "",
    aktif: true,
    sira: 28
  },

  {
    kategori: "İçecek",
    ad: "Fuse Tea",
    fiyat: 60,
    icerik: "Şeftalili soğuk çay",
    alerjen: "Yok",
    kalori: "90 kcal",
    protein: "0 g",
    karbonhidrat: "22 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0.02 g",
    resim: "",
    aktif: true,
    sira: 29
  },

  {
    kategori: "İçecek",
    ad: "Şalgam",
    fiyat: 40,
    icerik: "Şalgam suyu",
    alerjen: "Yok",
    kalori: "15 kcal",
    protein: "0 g",
    karbonhidrat: "3 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "1.8 g",
    resim: "",
    aktif: true,
    sira: 30
  },

  {
    kategori: "İçecek",
    ad: "Gazoz",
    fiyat: 50,
    icerik: "Gazlı meşrubat",
    alerjen: "Yok",
    kalori: "135 kcal",
    protein: "0 g",
    karbonhidrat: "34 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0.02 g",
    resim: "",
    aktif: true,
    sira: 31
  },

  {
    kategori: "İçecek",
    ad: "Sade Soda",
    fiyat: 20,
    icerik: "Doğal mineralli su",
    alerjen: "Yok",
    kalori: "0 kcal",
    protein: "0 g",
    karbonhidrat: "0 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0 g",
    resim: "",
    aktif: true,
    sira: 32
  },

  {
    kategori: "İçecek",
    ad: "Meyveli Soda",
    fiyat: 25,
    icerik: "Meyve aromalı soda",
    alerjen: "Yok",
    kalori: "42 kcal",
    protein: "0 g",
    karbonhidrat: "10 g",
    yag: "0 g",
    lif: "0 g",
    tuz: "0.01 g",
    resim: "",
    aktif: true,
    sira: 33
  }

];

async function uploadMenu() {

    for (const urun of menu) {

        await setDoc(

            doc(db, "menu", urun.ad),

            urun

        );

        console.log(`${urun.ad} güncellendi`);

    }

    alert("Menü başarıyla güncellendi.");

}

uploadMenu();