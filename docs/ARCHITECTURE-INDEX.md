# MANCINIK Architecture Index

> Bu doküman, ChatGPT veya başka bir yapay zekânın projeyi kısa sürede anlayabilmesi için hazırlanmış ana referans dokümandır.
>
> Bu dosya teknik ayrıntıları tekrar etmez.
> İlgili dokümanlara yönlendirir ve temel proje kararlarını özetler.

---

# 1. Proje

Proje Adı

MANCINIK

Amaç

MANCINIK;

Harita destekli mühendislik hesaplamaları yapan,
fırlatma ve düşme noktaları üzerinden çalışan,
modüler mimariye sahip profesyonel bir mühendislik uygulamasıdır.

---

# 2. Dokümantasyon Yapısı

docs/

01-adr/
Karar kayıtları (Architecture Decision Records)

02-architecture/
Genel mimari

03-ui/
Arayüz tasarımı

04-calculation/
Fizik ve hesaplama modelleri

05-api/
API tasarımları

06-testing/
Test stratejileri

07-releases/
Sürüm notları

---

# 3. Mimari İlkeler

Bu projede aşağıdaki kurallar zorunludur.

• Zorunlu olmadıkça mevcut mimari değiştirilmez.

• Refactor yalnızca gerçek ihtiyaç olduğunda yapılır.

• Kod tekrarından kaçınmak önemlidir ancak okunabilirlik daha önceliklidir.

• Provider tabanlı mimari tercih edilir.

• Service katmanı UI ile Provider arasında bulunur.

• UI hiçbir zaman Provider ile doğrudan konuşmaz.

---

# 4. Kodlama Standartları

Klasör isimleri

camelCase

Örnek

components/

map/

launchPoint/

dropPoint/

Dosya isimleri

React Component

PascalCase

Örnek

LaunchPointForm.tsx

MapCanvas.tsx

Utility

camelCase

coordinateFilter.ts

coordinateValidator.ts

Type / Interface

Dosya adı

camelCase

locationInput.ts

İçindeki tip

PascalCase

LocationInput

---

# 5. Kod Üretme Kuralları

Kod önerirken;

Dosyanın tamamı verilmelidir.

Sadece değişecek satırlar verilmez.

Yeni dosya oluşturulacaksa tam yolu belirtilir.

Her adım test edilebilir olmalıdır.

---

# 6. Geliştirme Yaklaşımı

Sprint yerine

İşlev (Feature) bazlı geliştirme yapılır.

Her işlev sonunda;

Derleme hatası olmamalıdır.

Çalışan sistem korunmalıdır.

Gerekirse commit atılır.

---

# 7. Harita Altyapısı

Harita modülü provider tabanlıdır.

Katmanlar

React UI

↓

MapService

↓

MapProvider

↓

MapLibreProvider

Harita sağlayıcısı ileride değiştirilebilir olmalıdır.

---

# 8. Validation

Validation

UI'dan bağımsızdır.

Validator

ValidationCode döndürür.

Resolver

Kullanıcı mesajını üretir.

UI

Sadece resolver kullanır.

---

# 9. Bu Dosyanın Amacı

Bu dosya;

Yeni bir sohbet başladığında,

yapay zekânın projeyi hızlıca anlayabilmesi için hazırlanmıştır.

Bu dosya ayrıntılı mimari dokümanı değildir.

Detaylar ilgili klasörlerde yer alır.

# 10. AI Çalışma Kuralları

Bu projede yapay zekâ aşağıdaki kurallara uymalıdır.

- Mevcut mimariyi gereksiz yere değiştirmemelidir.
- Daha önce alınmış kararlarla çelişen öneriler sunmamalıdır.
- Yeni standart üretmeden önce mevcut dokümanları esas almalıdır.
- Kod değişikliklerinde her zaman tam dosya içeriği vermelidir.
- Klasör ve dosya isimlendirmesinde proje standartlarına uymalıdır.
- Büyük mimari değişiklikler önermeden önce gerekçesini açıklamalıdır.



3. Harita Mimarisi (Baseline v1.0)
    a. Klasör yapısı
    b. Katman mimarisi (Base / Overlay)
    c. Provider katmanı
    d. Service katmanı
    e. Engine katmanı
    f. Style Registry
    g. MapEngine sorumlulukları
    h. Genişletme kuralları (yeni sağlayıcı, yeni katman, yeni stil nasıl eklenir)