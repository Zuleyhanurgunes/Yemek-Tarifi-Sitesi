# 🍲 NefisLezzetler — Yemek Tarifleri ve Besin Değerleri Portalı

**CEN227 İnternet Programcılığı — Vize Projesi**

## 📖 Proje Hakkında

**NefisLezzetler**, günlük ev yemekleri tariflerini keşfetmek, malzeme ve yapılış adımlarını incelemek, yeni tarifler ekleyip yönetmek ve tariflerin besin değerlerini karşılaştırmak için geliştirilmiş bir web uygulamasıdır. Herhangi bir harici kütüphane, framework veya backend sunucusu gerektirmeden yalnızca saf **HTML5**, **CSS3** ve **JavaScript** ile hazırlanmıştır.

---

## ✨ Özellikler

- **Tarif Listeleme, Arama ve Filtreleme (`index.html`):** Başlangıçta yer alan 6 tarifi ve kullanıcının eklediği tarifleri kart düzeninde listeler. Tarif adı veya açıklamasına göre anlık arama, kategori filtreleme (*Çorbalar, Ana Yemekler, Salatalar, Tatlılar*), tarif silme ve varsayılan listeye sıfırlama desteği sunar.
- **Tarif Detay Sayfası (`detail.html`):** URL parametresi (`?id=X`) ile seçilen tarifin hazırlama/pişirme süresi, porsiyon, zorluk derecesi, malzeme listesi, adım adım hazırlanışı ve porsiyon başına besin değerlerini görüntüler.
- **Yeni Tarif Ekleme Formu (`form.html`):** Zorunlu 4 alan (tarif adı, kategori, malzemeler, hazırlanış adımları) ile isteğe bağlı besin değerlerinin negatif olmaması için JavaScript tabanlı form doğrulaması yapar; boş bırakılan isteğe bağlı alanlara (süre, porsiyon, açıklama vb.) varsayılan değerler atanır. Kaydedilen tarifler `localStorage` üzerinde saklanır ve tüm sayfalara anında yansır.
- **Besin Değerleri Tablosu ve İstatistikler (`table.html`):** Tüm tariflerin kalori, protein, karbonhidrat ve yağ değerlerini karşılaştırmalı bir HTML tablosu (`<table>`) içinde gösterir; anlık arama ile birlikte toplam tarif sayısı, ortalama kalori, en yüksek proteinli ve en düşük kalorili tarif özetlerini hesaplar.

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5:** Sayfa iskeleti, menü, tarif ekleme formu ve besin değerleri tablosu.
- **CSS3:** Ortak renk ve stil tanımları, Flexbox/Grid sayfa düzeni ve mobil uyumlu (responsive) tasarım.
- **JavaScript:** Harici kütüphane kullanmadan tarif listeleme, arama ve kategori filtreleme, sayfalar arası tarif seçimi (`?id=`), tarayıcı hafızasında (`localStorage`) veri saklama ve form kontrolü.
- **Görseller (`images/`):** Başlangıçtaki 6 tarif için proje klasöründe saklanan yemek fotoğrafları.

---

## 📁 Proje Yapısı

```text
web vize projesi/
├── index.html      # Tarif listeleme, arama ve kategori filtreleme sayfası
├── detail.html     # Seçilen tarifin malzeme, yapılış ve besin detayı sayfası
├── form.html       # Yeni tarif ekleme ve doğrulama formu
├── table.html      # Besin değerleri karşılaştırma tablosu ve özet istatistikler
├── style.css       # Tüm sayfalar için ortak stil dosyası
├── data.js         # Başlangıç tarif verileri ve localStorage yardımcıları
├── main.js         # Sayfa etkileşimleri, filtreleme, doğrulama ve tablo mantığı
├── images/         # Başlangıç tariflerine ait yerel görseller
└── README.md       # Proje dokümantasyonu
```

---

## 🚀 Kurulum ve Kullanım

### Kurulum
Proje herhangi bir paket yöneticisi, derleme aracı veya sunucu kurulumu gerektirmez:

1. Proje dosyalarını bilgisayarınıza indirin veya GitHub deposunu klonlayın.
2. Proje klasöründeki `index.html` dosyasını herhangi bir modern web tarayıcısında (Google Chrome, Microsoft Edge, Firefox vb.) açın.

### Kullanım
1. **Tarifleri Keşfetme:** Ana sayfada (`index.html`) arama kutusunu veya kategori butonlarını kullanarak tarifleri filtreleyebilirsiniz.
2. **Detayları İnceleme:** Herhangi bir tarif kartındaki **Tarifi İncele** butonuna tıklayarak malzeme listesine, yapılış adımlarına ve besin değerlerine ulaşabilirsiniz.
3. **Yeni Tarif Ekleme:** Üst menüdeki **+ Yeni Tarif Ekle** bağlantısından zorunlu alanları doldurarak yeni tarif kaydedebilirsiniz.
4. **Karşılaştırma ve Sıfırlama:** **Besin Değerleri** sayfasından tüm tarifleri tablo hâlinde karşılaştırabilir, dilediğiniz tarifi silebilir; ana sayfadaki **Varsayılanları Sıfırla** veya tablo sayfasındaki **Sıfırla** butonuyla başlangıç verilerine dönebilirsiniz.

---

## 👥 Katkıda Bulunanlar

| Ad Soyad | Öğrenci Numarası |
| :--- | :--- |
| Ceyhun Özkan | 2024555070 |
| Arda Akın | 2024555004 |
| Züleyha Nur Güneş | 2024555046 |
