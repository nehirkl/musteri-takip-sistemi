# musteri-takip-sistemi
"HTML, CSS ve JavaScript kullanılarak geliştirilen, LocalStorage tabanlı, dinamik takvimli ve kullanıcı oturum yönetimli modern müşteri kontrol paneli."


# 🚀 Müşteri Kontrol & Ajanda Paneli

Bu proje, işletmelerin müşterilerini yönetebileceği ve takvim üzerinden etkinlik takibi yapabileceği modern, hızlı ve kullanıcı dostu bir yönetim arayüzüdür. Tamamen tarayıcı üzerinde çalışır ve herhangi bir harici veritabanı kurulumu gerektirmez.



## ✨ Özellikler

* **Güvenli Giriş Sistemi:** Demo kullanıcı (admin/1234) ile oturum yönetimi.
* **Oturum Koruma:** Sayfa yenilense dahi `LocalStorage` sayesinde kullanıcıyı hatırlar.
* **Dinamik Müşteri Yönetimi (CRUD):**
    * Yeni müşteri ekleme.
    * Mevcut müşterileri görüntüleme ve detaylarını inceleme.
    * Müşteri bilgilerini güncelleme (Edit).
* **Akıllı Takvim:** * Ay ve yıl bazlı otomatik gün hesaplama.
    * Hücre bazlı etkinlik (Event) ekleme ve takip etme.
* **Kalıcı Hafıza:** Tüm veriler tarayıcının yerel depolama alanında (LocalStorage) saklanır.
* **Responsive Tasarım:** Mobil, tablet ve masaüstü cihazlarla tam uyumlu (CSS Grid & Flexbox).

## 🛠️ Kullanılan Teknolojiler

* **HTML5:** Uygulamanın semantik yapısı ve iskeleti.
* **CSS3:** Modern arayüz tasarımı, Grid/Flexbox yerleşimleri ve özel animasyonlar.
* **JavaScript (ES6+):** * Dinamik DOM manipülasyonu.
    * LocalStorage veri yönetimi.
    * Takvim algoritmaları.
* **SVG:** Kayıpsız ve yüksek performanslı vektörel ikonlar.



## 🚀 Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için şu adımları izleyin:

1.  Depoyu bilgisayarınıza indirin veya klonlayın:
    ```bash
    git clone [https://github.com/kullaniciadi/proje-adi.git](https://github.com/kullaniciadi/proje-adi.git)
    ```
2.  Proje klasörüne gidin.
3.  `index.html` dosyasını herhangi bir modern tarayıcıda (Chrome, Edge, Firefox vb.) açın.

## 📝 Notlar (Önemli)

* Bu proje bir **Single Page Application (SPA)** mantığıyla geliştirilmiştir.
* Verileriniz tarayıcı önbelleğine kaydedilir; tarayıcı geçmişini tamamen temizlemek verilerin kaybolmasına neden olabilir.

## 🤝 Katkıda Bulunma

Geliştirmeler için her türlü katkıya açıktır. Lütfen bir "Pull Request" gönderin veya bir "Issue" açarak geri bildirimde bulunun.
