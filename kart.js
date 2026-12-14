const form = document.querySelector("#kart-formu");
const kare = document.querySelector("#kare");
const yuklemeAlani = document.querySelector("#yukleme-alani");
const ozelGorselInput = document.querySelector("#ozel-gorsel");
const dosyaBilgisi = document.querySelector("#dosya-bilgisi");
const ozelKonum = document.querySelector("#ozel-konum");
const baslik = document.querySelector("#baslik");
const isim = document.querySelector("#isim");
const yorum = document.querySelector("#yorum");

const kart = document.querySelector("#kart");
const kartCerceve = document.querySelector("#kart-cerceve");
const kartGorseli = document.querySelector("#kart-gorseli");
const kartKaresi = document.querySelector("#kart-karesi");
const kartBasligi = document.querySelector("#kart-basligi");
const kartYorumu = document.querySelector("#kart-yorumu");
const kartImza = document.querySelector("#kart-imza");
const durum = document.querySelector("#durum");
const yazdir = document.querySelector("#yazdir");

const panoBos = document.querySelector("#pano-bos");
const kartPanosu = document.querySelector("#kart-panosu");
const panoyuTemizle = document.querySelector("#panoyu-temizle");

const DEPO_ANAHTARI = "kadrajinDisindaKartpostallar";
let yuklenenGorsel = null;
let kartpostallar = kayitliKartpostallariYukle();

// Hazır galeri karelerinin boyut, çerçeve yönü ve erişilebilirlik (alt) bilgileri
const kareBilgileri = {
  "01": {
    src: "fotograflar/kare-01.jpg",
    width: 826,
    height: 619,
    dikey: false,
    genis: false,
    alt: "Gün batımında Ren Nehri üzerinden geçen yük gemisi, sağda Hohenzollern Köprüsü ve ufukta Köln Katedrali"
  },
  "02": {
    src: "fotograflar/kare-02.jpg",
    width: 826,
    height: 619,
    dikey: false,
    genis: false,
    alt: "Gezi teknesinin üst güvertesinden Ren Nehri üzerinde yükselen Rheinturm kulesi ve gün batımı silüeti"
  },
  "03": {
    src: "fotograflar/kare-03.jpg",
    width: 1024,
    height: 576,
    dikey: false,
    genis: true,
    alt: "Bonn Botanik Bahçesi'nde sonbahar yapraklarıyla çevrili durgun gölete bakan üç ahşap bank"
  },
  "04": {
    src: "fotograflar/kare-04.jpg",
    width: 349,
    height: 619,
    dikey: true,
    genis: false,
    alt: "Bonn Münsterplatz meydanında Noel ağacı ve dönme dolap önünde yükselen Ludwig van Beethoven heykeli"
  }
};

function kayitliKartpostallariYukle() {
  try {
    const hamVeri = localStorage.getItem(DEPO_ANAHTARI);
    const liste = hamVeri ? JSON.parse(hamVeri) : [];
    return Array.isArray(liste) ? liste : [];
  } catch {
    return [];
  }
}

function kartpostallariKaydet() {
  try {
    localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(kartpostallar));
  } catch {
    // Tarayıcı depolama alanı dolu veya kapalıysa kartlar sayfa açıkken çalışmaya devam eder.
  }
}

// Görselin en-boy oranına göre kırpılmadan sergilenmesi için çerçeve sınıfını belirler
function oranBilgisiHesapla(genislik, yukseklik) {
  const oran = genislik / yukseklik;
  return {
    dikey: oran < 1.3,
    genis: oran > 1.38
  };
}

// Yüklenen fotoğrafı tarayıcıda okuyup uygun boyuta ölçekler
function kullaniciGorseliniIsle(dosya) {
  return new Promise((coz, reddet) => {
    const okuyucu = new FileReader();
    okuyucu.onerror = () => reddet(new Error("Dosya okunamadı."));
    okuyucu.onload = () => {
      const gorsel = new Image();
      gorsel.onerror = () => reddet(new Error("Geçerli bir görsel seçilmedi."));
      gorsel.onload = () => {
        const enUzunKenar = 1200;
        let hedefGenislik = gorsel.naturalWidth;
        let hedefYukseklik = gorsel.naturalHeight;

        if (hedefGenislik > enUzunKenar || hedefYukseklik > enUzunKenar) {
          const olcek = enUzunKenar / Math.max(hedefGenislik, hedefYukseklik);
          hedefGenislik = Math.round(hedefGenislik * olcek);
          hedefYukseklik = Math.round(hedefYukseklik * olcek);
        }

        const tuval = document.createElement("canvas");
        tuval.width = hedefGenislik;
        tuval.height = hedefYukseklik;
        const baglam = tuval.getContext("2d");
        baglam.fillStyle = "#fffdf9";
        baglam.fillRect(0, 0, hedefGenislik, hedefYukseklik);
        baglam.drawImage(gorsel, 0, 0, hedefGenislik, hedefYukseklik);

        const yon = oranBilgisiHesapla(hedefGenislik, hedefYukseklik);
        coz({
          src: tuval.toDataURL("image/jpeg", 0.85),
          width: hedefGenislik,
          height: hedefYukseklik,
          dikey: yon.dikey,
          genis: yon.genis,
          dosyaAdi: dosya.name
        });
      };
      gorsel.src = okuyucu.result;
    };
    okuyucu.readAsDataURL(dosya);
  });
}

function ozelEtiketMetni() {
  const girilenKonum = ozelKonum.value.trim();
  return girilenKonum || "Senin Kadrajından · Özel Fotoğraf";
}

function aktifGorselBilgisi() {
  if (kare.value === "ozel") {
    if (!yuklenenGorsel) {
      return null;
    }
    const etiket = ozelEtiketMetni();
    return {
      ...yuklenenGorsel,
      etiket,
      alt: baslik.value.trim() || etiket
    };
  }

  const hazir = kareBilgileri[kare.value] || kareBilgileri["01"];
  return {
    ...hazir,
    etiket: kare.selectedOptions[0].textContent
  };
}

function onizlemeGorseliniUygula(bilgi) {
  kartGorseli.src = bilgi.src;
  kartGorseli.width = bilgi.width;
  kartGorseli.height = bilgi.height;
  kartGorseli.alt = bilgi.alt;
  kartCerceve.classList.toggle("is-portrait", Boolean(bilgi.dikey));
  kartCerceve.classList.toggle("is-wide", Boolean(bilgi.genis));
  kartKaresi.textContent = bilgi.etiket;
}

function seciliKareyiGoster() {
  const ozelSecili = kare.value === "ozel";
  yuklemeAlani.classList.toggle("is-active", ozelSecili);
  ozelGorselInput.setCustomValidity("");

  if (ozelSecili) {
    if (yuklenenGorsel) {
      onizlemeGorseliniUygula(aktifGorselBilgisi());
    } else {
      kartKaresi.textContent = ozelEtiketMetni();
      dosyaBilgisi.textContent = "Kartpostalda kullanmak için bilgisayarından veya telefonundan bir fotoğraf seç.";
    }
    return;
  }

  onizlemeGorseliniUygula(aktifGorselBilgisi());
}

function kartpostaliOnizlemedeAc(veri) {
  onizlemeGorseliniUygula({
    src: veri.src,
    width: veri.width,
    height: veri.height,
    dikey: veri.dikey,
    genis: veri.genis,
    etiket: veri.etiket,
    alt: veri.baslik
  });

  kartBasligi.textContent = veri.baslik;
  kartYorumu.textContent = veri.yorum;
  kartYorumu.hidden = !veri.yorum;
  kartImza.textContent = veri.imza ? "— " + veri.imza : "";
  kartImza.hidden = !veri.imza;
  yazdir.hidden = false;
}

function onizlemeyiSifirla() {
  yuklenenGorsel = null;
  dosyaBilgisi.textContent = "Dosya seçtiğinde kartpostal otomatik olarak senin fotoğrafına geçer.";
  seciliKareyiGoster();
  kartBasligi.textContent = "Kartpostal önizlemesi";
  kartYorumu.textContent = "";
  kartYorumu.hidden = true;
  kartImza.textContent = "";
  kartImza.hidden = true;
  yazdir.hidden = true;
  durum.textContent = "";
  baslik.setCustomValidity("");
  ozelGorselInput.setCustomValidity("");
}

function panoyuCiz() {
  kartPanosu.textContent = "";
  const bosMu = kartpostallar.length === 0;
  panoBos.hidden = !bosMu;
  kartPanosu.hidden = bosMu;
  panoyuTemizle.hidden = bosMu;

  kartpostallar.forEach(oge => {
    const makale = document.createElement("article");
    makale.className = "entry";

    const cerceve = document.createElement("div");
    cerceve.className = "photo-frame";
    if (oge.dikey) {
      cerceve.classList.add("is-portrait");
    }
    if (oge.genis) {
      cerceve.classList.add("is-wide");
    }

    const resim = document.createElement("img");
    resim.src = oge.src;
    resim.width = oge.width;
    resim.height = oge.height;
    resim.alt = oge.baslik;
    resim.loading = "lazy";
    cerceve.append(resim);

    const meta = document.createElement("p");
    meta.className = "entry-meta";
    meta.textContent = oge.etiket;

    const kartBaslikEl = document.createElement("h3");
    kartBaslikEl.textContent = oge.baslik;

    makale.append(cerceve, meta, kartBaslikEl);

    if (oge.yorum) {
      const yorumEl = document.createElement("p");
      yorumEl.className = "saved-card-comment";
      yorumEl.textContent = oge.yorum;
      makale.append(yorumEl);
    }

    if (oge.imza) {
      const imzaEl = document.createElement("p");
      imzaEl.className = "card-author";
      imzaEl.textContent = "— " + oge.imza;
      makale.append(imzaEl);
    }

    const aksiyonlar = document.createElement("div");
    aksiyonlar.className = "card-actions";

    const onizleBtn = document.createElement("button");
    onizleBtn.type = "button";
    onizleBtn.className = "text-link";
    onizleBtn.textContent = "Önizle ve yazdır";
    onizleBtn.addEventListener("click", () => {
      kartpostaliOnizlemedeAc(oge);
      durum.textContent = "Seçilen kartpostal önizlemeye yüklendi.";
      kart.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    const silBtn = document.createElement("button");
    silBtn.type = "button";
    silBtn.className = "text-link danger-link";
    silBtn.textContent = "Kaldır";
    silBtn.addEventListener("click", () => {
      kartpostallar = kartpostallar.filter(k => k.id !== oge.id);
      kartpostallariKaydet();
      panoyuCiz();
    });

    aksiyonlar.append(onizleBtn, silBtn);
    makale.append(aksiyonlar);
    kartPanosu.append(makale);
  });
}

// Galeriden gelen bağlantı (?kare=01 vb.), formda ilgili fotoğrafı varsayılan seçili yapar.
const gelenKare = new URLSearchParams(location.search).get("kare");
if (gelenKare && gelenKare !== "ozel" && Array.from(kare.options).some(opt => opt.value === gelenKare)) {
  kare.options[kare.selectedIndex].defaultSelected = false;
  kare.value = gelenKare;
  kare.selectedOptions[0].defaultSelected = true;
}

seciliKareyiGoster();
panoyuCiz();

kare.addEventListener("change", seciliKareyiGoster);
baslik.addEventListener("input", () => baslik.setCustomValidity(""));

ozelKonum.addEventListener("input", () => {
  if (kare.value === "ozel") {
    kartKaresi.textContent = ozelEtiketMetni();
  }
});

ozelGorselInput.addEventListener("change", async () => {
  ozelGorselInput.setCustomValidity("");
  const dosya = ozelGorselInput.files && ozelGorselInput.files[0];
  if (!dosya) {
    return;
  }

  if (!dosya.type.startsWith("image/")) {
    ozelGorselInput.value = "";
    dosyaBilgisi.textContent = "Lütfen JPG, PNG veya WebP biçiminde bir görsel dosyası seç.";
    return;
  }

  dosyaBilgisi.textContent = "Fotoğraf hazırlanıyor...";
  try {
    yuklenenGorsel = await kullaniciGorseliniIsle(dosya);
    kare.value = "ozel";
    dosyaBilgisi.textContent = "Yüklenen fotoğraf: " + dosya.name;
    seciliKareyiGoster();
    durum.textContent = "Fotoğrafın önizlemeye yerleştirildi. Başlığını yazıp panoya ekleyebilirsin.";
  } catch {
    yuklenenGorsel = null;
    dosyaBilgisi.textContent = "Görsel okunamadı. Lütfen başka bir fotoğraf dene.";
  }
});

form.addEventListener("reset", () => {
  setTimeout(onizlemeyiSifirla, 0);
});

form.addEventListener("submit", event => {
  event.preventDefault();

  if (kare.value === "ozel" && !yuklenenGorsel) {
    ozelGorselInput.setCustomValidity("Kartpostal oluşturmak için lütfen bir fotoğraf dosyası seç.");
    ozelGorselInput.reportValidity();
    return;
  }

  if (!baslik.value.trim()) {
    baslik.setCustomValidity("Kartpostalın için bir başlık yaz.");
    baslik.reportValidity();
    return;
  }

  const gorselBilgisi = aktifGorselBilgisi();
  const yeniKartpostal = {
    id: String(Date.now()),
    src: gorselBilgisi.src,
    width: gorselBilgisi.width,
    height: gorselBilgisi.height,
    dikey: Boolean(gorselBilgisi.dikey),
    genis: Boolean(gorselBilgisi.genis),
    etiket: gorselBilgisi.etiket,
    baslik: baslik.value.trim(),
    yorum: yorum.value.trim(),
    imza: isim.value.trim()
  };

  kartpostaliOnizlemedeAc(yeniKartpostal);
  kartpostallar.unshift(yeniKartpostal);
  kartpostallariKaydet();
  panoyuCiz();

  durum.textContent = "Kartpostalın oluşturuldu ve aşağıdaki panoya eklendi.";
});

panoyuTemizle.addEventListener("click", () => {
  kartpostallar = [];
  kartpostallariKaydet();
  panoyuCiz();
  durum.textContent = "Kartpostal panosu temizlendi.";
});

yazdir.addEventListener("click", () => window.print());
