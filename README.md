# Kadrajın Dışında — Almanya Gezi Günlüğü

Almanya'nın Kuzey Ren-Vestfalya bölgesindeki **Köln, Düsseldorf ve Bonn** gezisinde çekilen dört fotoğrafı, deklanşöre basıldığı anda çerçevenin dışında kalan yol notları ve atmosfer ayrıntılarıyla bir araya getiren bireysel web sitesi projesi.

- **Ders:** BİL-113 Web Teknolojileri (Seçenek A – Bireysel Web Sitesi Geliştirme)
- **Öğrenci Adı ve Soyadı:** Yusuf Uzun

## Proje Hakkında

Bir gezi fotoğrafı çoğu zaman yalnızca tek bir anı gösterir; oysa o karenin hemen dışında trenlerin uğultusu, nehir rüzgârı, meydandaki Noel pazarı kokuları veya yaprak hışırtıları vardır. **Kadrajın Dışında**, Ren Nehri kıyısındaki üç şehirlik rotayı iki tematik seçki altında sunar ve ziyaretçilerin kendi başlıklarıyla yazdırılabilir bir gezi kartpostalı oluşturmasına olanak tanır.

## Sayfa ve Klasör Yapısı

```text
kadrajin-disinda/
├── index.html            # Ana sayfa: kapak karesi, üç şehirlik rota özeti ve seçki bağlantıları
├── galeri.html           # Galeri: iki tematik bölümde dört gezi fotoğrafı ve açılır çekim notları
├── senin-gozunden.html   # Ziyaretçi defteri: galeri karesi veya kendi fotoğrafınla kartpostal ekleme sayfası
├── style.css             # Ortak tasarım, paspartu fotoğraf çerçeveleri, mobil ve yazdırma stilleri
├── kart.js               # Görsel yükleme, canlı kartpostal oluşturma, panoya kaydetme ve yazdırma betiği
├── fotograflar/
│   ├── kare-01.jpg       # Köln · Ren Üzerinde Katedral Silüeti (Kapak)
│   ├── kare-02.jpg       # Düsseldorf · Tekne Güvertesinden Kızıl Ufuk
│   ├── kare-03.jpg       # Bonn · Botanik Bahçesi'nde Üç Bank
│   └── kare-04.jpg       # Bonn · Beethoven Meydanında Kış Panayırı
└── README.md             # Proje tanıtım belgesi
```

## Kullanılan Teknolojiler

- **HTML5:** Semantik sayfa yapısı (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `figcaption`, `details`/`summary`, `table`, `ul`/`li`, `form`, `footer`) ve erişilebilir görsel açıklamaları (`alt`).
- **CSS3:** Özel renk değişkenleri (`:root`), `CSS Grid` ve `Flexbox` sayfa düzeni, farklı en-boy oranındaki (yatay ve dikey) fotoğrafları kırpmadan sergileyen paspartu çerçeveler (`aspect-ratio`, `object-fit: contain`), mobil uyumluluk (`@media`) ve kartpostal yazdırma görünümü (`@media print`).
- **JavaScript (`kart.js`):** Galeriden gelen `?kare=` parametresine göre fotoğraf seçimi, kullanıcının kendi fotoğrafını yükleyip (`FileReader` & `<canvas>`) en-boy oranına göre çerçeveleme, oluşturulan kartpostalları sayfadaki panoya ekleme (`localStorage`) ve yazdırma / PDF kaydetme desteği.

## Çalıştırma

Herhangi bir ek kurulum veya sunucu gerektirmez. Depoyu klonladıktan ya da indirdikten sonra `index.html` dosyasını doğrudan bir web tarayıcısında açarak tüm sayfalar arasında gezinebilirsiniz.
