# 📱 Namaz Vakitleri PWA (Progressive Web App)

İstanbul için namaz vakitlerini gösteren, **ana ekrana eklenebilir** mobil uygulama.

## 🎯 Özellikler

✅ **Ana ekrana eklenebilir** - Gerçek uygulama gibi açılır
✅ **Offline çalışır** - İnternet olmadan da çalışır
✅ **Otomatik güncelleme** - Her gün güncel vakitleri çeker
✅ **Mobil uyumlu** - Telefon için optimize edilmiş
✅ **Bildirim hazır** - (İsteğe bağlı eklenebilir)
✅ **Hızlı ve hafif** - Anında yüklenir

---

## 📲 Nasıl Kurulur?

### YÖNTEM 1: GitHub Pages ile (Önerilen - Ücretsiz)

1. **GitHub hesabı açın** (yoksa): https://github.com
2. **Yeni repository oluşturun**:
   - "New repository" tıklayın
   - İsim: `namaz-vakitleri`
   - Public seçin
   - "Create repository" tıklayın

3. **Dosyaları yükleyin**:
   - "uploading an existing file" linkine tıklayın
   - Tüm dosyaları sürükleyip bırakın (index.html, manifest.json, service-worker.js, ikonlar)
   - "Commit changes" tıklayın

4. **GitHub Pages'i aktifleştirin**:
   - Settings > Pages'e gidin
   - Source: "Deploy from a branch" seçin
   - Branch: "main" seçin
   - Save tıklayın

5. **5-10 dakika bekleyin**, siteniz hazır:
   - `https://KULLANICI_ADINIZ.github.io/namaz-vakitleri/`

---

### YÖNTEM 2: Netlify ile (Daha Hızlı)

1. **Netlify'a gidin**: https://netlify.com
2. **GitHub ile giriş yapın**
3. **"Add new site" > "Import an existing project"**
4. GitHub repo'nuzu seçin
5. Deploy tıklayın
6. 2 dakikada hazır!

---

### YÖNTEM 3: Vercel ile

1. **Vercel'e gidin**: https://vercel.com
2. GitHub ile giriş yapın
3. "New Project" tıklayın
4. Repository'nizi seçin
5. Deploy tıklayın

---

### YÖNTEM 4: Kendi Sunucunuz

FTP ile dosyaları yükleyin:
```
public_html/
  ├── index.html
  ├── manifest.json
  ├── service-worker.js
  ├── icon-192.png
  └── icon-512.png
```

---

## 📱 Telefona Nasıl Kurulur?

### Android:
1. Tarayıcıda siteyi açın
2. Menü (⋮) > "Ana ekrana ekle"
3. "Ekle" tıklayın
4. ✅ Uygulama hazır!

### iPhone (iOS):
1. Safari'de siteyi açın
2. Paylaş butonu (⬆️) tıklayın
3. Aşağı kaydırıp "Ana Ekrana Ekle" seçin
4. "Ekle" tıklayın
5. ✅ Uygulama hazır!

---

## 🎨 İkonlar

**ÖNEMLİ:** `icon-192.png` ve `icon-512.png` dosyalarını eklemelisiniz.

### İkon oluşturma:
1. **Canva**: https://www.canva.com
   - "App icon" şablonu seçin
   - Yeşil arkaplan + 🕌 cami ikonu ekleyin
   - 192x192 ve 512x512 olarak indirin

2. **Favicon.io**: https://favicon.io/
   - "Text to Icon" seçin
   - Emoji: 🕌
   - Background: #2E7D32 (yeşil)
   - İndir ve boyutlandır

3. **Hızlı Çözüm**:
   - Google'dan "mosque icon png" ara
   - 192x192 ve 512x512 boyutuna dönüştür
   - Dosyaları proje klasörüne koy

---

## 🔧 Özelleştirme

### Renk Değiştirme:
`index.html` içinde:
```css
background: #2E7D32; /* Yeşil */
```
Yerine başka bir renk kodu yazın.

### Şehir Değiştirme:
```javascript
const ISTANBUL_LAT = 41.0082;
const ISTANBUL_LNG = 28.9784;
```
Koordinatları değiştirin (Google Maps'ten alabilirsiniz).

---

## 🌐 Canlı Demo

Dosyaları yükledikten sonra şu şekilde çalışacak:
- **Anasayfa**: Anlık saat ve aktif vakit
- **Liste**: Tüm günlük vakitler
- **Offline**: İnternet olmadan da çalışır
- **Güncelleme**: Her gün otomatik güncellenir

---

## 📝 Dosya Yapısı

```
PWA-NamazVakitleri/
├── index.html           # Ana sayfa
├── manifest.json        # PWA yapılandırması
├── service-worker.js    # Offline çalışma
├── icon-192.png        # Küçük ikon
├── icon-512.png        # Büyük ikon
└── README.md           # Bu dosya
```

---

## ❓ Sık Sorulan Sorular

**S: Ücretsiz mi?**  
C: Evet, GitHub Pages, Netlify ve Vercel tamamen ücretsiz.

**S: Domain gerekli mi?**  
C: Hayır, ücretsiz subdomain veriliyor (.github.io, .netlify.app vb.)

**S: Bildirim gönderiyor mu?**  
C: Şu an hayır, ama eklenebilir (isterseniz eklerim).

**S: Hangi tarayıcılarda çalışır?**  
C: Chrome, Safari, Firefox, Edge - hepsinde çalışır.

**S: İnternet olmadan çalışır mı?**  
C: Evet, son yüklenen veriler kullanılır.

---

## 🚀 Hızlı Başlangıç

```bash
# 1. Dosyaları indirin
# 2. İkonları ekleyin (icon-192.png, icon-512.png)
# 3. GitHub'a yükleyin veya hosting'e atın
# 4. Telefonda açın ve "Ana ekrana ekle" deyin
# 5. Hazır! 🎉
```

---

## 💡 İpuçları

- İlk açılışta internet gerekli (vakitleri çekmek için)
- Sonraki açılışlarda offline çalışır
- Her gün otomatik güncellenir
- Bildirim eklemek isterseniz söyleyin

---

## 📧 Destek

Sorun yaşarsanız:
1. Console'u kontrol edin (F12)
2. Service Worker kayıtlı mı bakın
3. HTTPS kullanıyor musunuz? (PWA için gerekli)

---

**Kolay gelsin! 🕌**
