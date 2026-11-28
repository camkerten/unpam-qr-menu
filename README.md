# QR Menü

## Dosyalar
- `menu.json` → Ürünler, fiyatlar, kategoriler, iletişim bilgileri. Fiyat değiştirmek için SADECE bunu düzenle.
- `index.html` → Sayfanın iskeleti.
- `style.css` → Renkler ve görünüm. Marka rengi `menu.json` içindeki `brandColor` alanından da değişir.
- `app.js` → Menüyü okuyup ekrana çizen kod (router, arama, slider, beğenme, görüş formu).
- `img/` → Fotoğraflar.
- `onizle.bat` → Bilgisayarında önizleme için.

## Bilgisayarda önizleme
`index.html`'e çift tıklamak yetmez: tarayıcı güvenlik nedeniyle `menu.json`'u diskten okutmaz.
Bunun yerine `onizle.bat`'a çift tıkla. Küçük bir yerel sunucu açılır ve menü tarayıcıda
http://localhost:8137 adresinde görünür. (Python gerekir.)

## menu.json kuralları
1. Metinler çift tırnak içinde: "Kuymak". Sayılar tırnaksız: 280
2. Listenin son elemanından sonra virgül yok.
3. "id" değerlerini değiştirme.

## Unpam menüsüne özel alanlar
- Birden fazla fiyatı olan ürün (pizza boyları, az porsiyon):
  "price": 280, "variants": [ {"name":{"tr":"Küçük"},"price":280}, {"name":{"tr":"Orta"},"price":350} ]
- Fiyatı belli olmayan ürün: "price": null → menüde "Fiyat için sorunuz" yazar.
- Görüş formu: Google Form linkini "feedbackForm" alanına yapıştır → yan menüde "Fikriniz Bizim İçin Değerli" sayfası açılır.
- Kategori notu (ör. "Etinizin pişme derecesini görevliye belirtiniz."): kategoriye "note": {"tr": "..."}
- Ürünü geçici olarak kaldırmak için: "available": false → "Tükendi" görünür.
- Alerjen bilgisi girmek için: "allergens": ["gluten", "milk", "egg", "nuts", "fish", "soy", "sesame"]
  Alan hiç yazılmazsa menüde "personelimize danışın" notu çıkar.

## Fiyatları Google E-Tablolar'dan yönetmek
1. `Unpam_Menu_Tablosu.xlsx` dosyasını Google Drive'a yükle ve Google E-Tablolar olarak aç.
2. Dosya → Paylaş → Web'de yayınla: "Urunler" sayfasını seç, biçim "Virgülle ayrılmış değerler (.csv)" → Yayınla → linki kopyala.
3. Aynısını "Kategoriler" sayfası için yap.
4. `menu.json` içinde `"sheets": {"urunler": "...", "kategoriler": "..."}` alanlarına iki linki yapıştır.
Bundan sonra fiyatlar tablodan okunur; tabloya ulaşılamazsa menü `menu.json`'daki kopyadan açılır.

## Kod güncellemesi sonrası
`index.html` içindeki `app.js?v=5` ve `style.css?v=5` numarasını her kod değişikliğinde bir artırın; böylece telefonlar eski kopyayı önbellekten göstermez. (menu.json ve Google tablosu için gerekmez.)
