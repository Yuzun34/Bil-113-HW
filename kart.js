const form = document.querySelector("#kart-formu");
const kare = document.querySelector("#kare");
const baslik = document.querySelector("#baslik");
const isim = document.querySelector("#isim");
const yorum = document.querySelector("#yorum");
const kartCerceve = document.querySelector("#kart-cerceve");
const kartGorseli = document.querySelector("#kart-gorseli");
const kartKaresi = document.querySelector("#kart-karesi");
const kartBasligi = document.querySelector("#kart-basligi");
const kartYorumu = document.querySelector("#kart-yorumu");
const kartImza = document.querySelector("#kart-imza");
const durum = document.querySelector("#durum");
const yazdir = document.querySelector("#yazdir");

// Her karenin boyut, çerçeve yönü ve erişilebilirlik (alt) bilgileri
const kareBilgileri = {
  "01": {
    width: 826,
    height: 619,
    dikey: false,
    genis: false,
    alt: "Gün batımında Ren Nehri üzerinden geçen yük gemisi, sağda Hohenzollern Köprüsü ve ufukta Köln Katedrali"
  },
  "02": {
    width: 826,
    height: 619,
    dikey: false,
    genis: false,
    alt: "Gezi teknesinin üst güvertesinden Ren Nehri üzerinde yükselen Rheinturm kulesi ve gün batımı silüeti"
  },
  "03": {
    width: 1024,
    height: 576,
    dikey: false,
    genis: true,
    alt: "Bonn Botanik Bahçesi'nde sonbahar yapraklarıyla çevrili durgun gölete bakan üç ahşap bank"
  },
  "04": {
    width: 349,
    height: 619,
    dikey: true,
    genis: false,
    alt: "Bonn Münsterplatz meydanında Noel ağacı ve dönme dolap önünde yükselen Ludwig van Beethoven heykeli"
  }
};

function seciliKareyiGoster() {
  const bilgi = kareBilgileri[kare.value] || kareBilgileri["01"];
  kartGorseli.src = "fotograflar/kare-" + kare.value + ".jpg";
  kartGorseli.width = bilgi.width;
  kartGorseli.height = bilgi.height;
  kartGorseli.alt = bilgi.alt;
  kartCerceve.classList.toggle("is-portrait", bilgi.dikey);
  kartCerceve.classList.toggle("is-wide", bilgi.genis);
  kartKaresi.textContent = kare.selectedOptions[0].textContent;
}

function onizlemeyiSifirla() {
  seciliKareyiGoster();
  kartBasligi.textContent = "Kartpostal önizlemesi";
  kartYorumu.textContent = "";
  kartYorumu.hidden = true;
  kartImza.textContent = "";
  kartImza.hidden = true;
  yazdir.hidden = true;
  durum.textContent = "";
  baslik.setCustomValidity("");
}

// Galeriden gelen bağlantı (?kare=01 vb.), formda ilgili fotoğrafı varsayılan seçili yapar.
const gelenKare = new URLSearchParams(location.search).get("kare");
if (Array.from(kare.options).some(option => option.value === gelenKare)) {
  kare.options[kare.selectedIndex].defaultSelected = false;
  kare.value = gelenKare;
  kare.selectedOptions[0].defaultSelected = true;
}

seciliKareyiGoster();

kare.addEventListener("change", seciliKareyiGoster);
baslik.addEventListener("input", () => baslik.setCustomValidity(""));

form.addEventListener("reset", () => {
  setTimeout(onizlemeyiSifirla, 0);
});

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!baslik.value.trim()) {
    baslik.setCustomValidity("Kartpostalın için bir başlık yaz.");
    baslik.reportValidity();
    return;
  }

  seciliKareyiGoster();
  kartBasligi.textContent = baslik.value.trim();
  kartYorumu.textContent = yorum.value.trim();
  kartYorumu.hidden = !kartYorumu.textContent;

  const imzaMetni = isim.value.trim();
  kartImza.textContent = imzaMetni ? "— " + imzaMetni : "";
  kartImza.hidden = !imzaMetni;

  yazdir.hidden = false;
  durum.textContent = "Kartpostalın hazır. Yazdırabilir veya PDF olarak kaydedebilirsin.";
});

yazdir.addEventListener("click", () => window.print());
