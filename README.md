# Stok Takip Uygulaması

Bu projede bir depodaki ürünlerin stoklarını takip edebileceğimiz basit bir web uygulaması yaptım. Lojistik alanıyla ilgilendiğim için konuyu stok takibi olarak seçtim.

Canlı site: https://stok-takip-ey7p.netlify.app

![Ekran görüntüsü](ekran-goruntusu.png)

## Uygulamada neler yapılabiliyor?

- Yeni ürün eklenebiliyor (ürün adı, kategori, miktar ve minimum stok)
- Ürünler tabloda listeleniyor ve isme göre aranabiliyor
- Ürün bilgileri düzenlenebiliyor, + ve - butonlarıyla stok artırılıp azaltılabiliyor
- Ürün silinebiliyor
- Stoğu minimum seviyenin altına düşen ürünler "Kritik stok" olarak kırmızı görünüyor
- Üstteki kartlarda toplam ürün çeşidi, toplam stok ve kritik stoktaki ürün sayısı yazıyor

Veriler LocalStorage'da tutulduğu için sayfa yenilense de kaybolmuyor.

## Kullandığım teknolojiler

- React (Vite ile kurdum)
- Bootstrap 5
- LocalStorage
- GitHub
- Netlify

## Nasıl çalıştırılır?

Bilgisayarda Node.js kurulu olmalı. Sonra terminale şunları yazmak yeterli:

```bash
git clone https://github.com/sevvalsinemersoz/stok-takip.git
cd stok-takip
npm install
npm run dev
```

Daha sonra tarayıcıda http://localhost:5173 adresine girilir.

## Yapay zekayı nasıl kullandım?

Projede yapay zeka asistanı olarak Claude'u kullandım. Önce proje fikrini ve uygulamada hangi bilgilerin tutulacağını onunla birlikte belirledim. React projesini kurarken ve terminal komutlarında takıldığım yerlerde ona sordum. Ürün ekleme, düzenleme, silme ve LocalStorage'a kaydetme kısımlarının kodunu onun yardımıyla yazdım. GitHub'a yüklerken aldığım yetki hatasını ve Netlify'da sitenin gizli görünmesi sorununu da çözmeme yardımcı oldu. Son olarak uygulamadaki tüm işlemleri kendim tek tek deneyerek kontrol ettim.