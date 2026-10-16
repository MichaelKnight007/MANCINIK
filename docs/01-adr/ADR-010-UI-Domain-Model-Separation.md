# ADR-010 UI Input Model ve Domain Model Ayrımı

## Status

Accepted

---

## Version

1.0

---

## Created

2026-09-15

---

## Problem

Kullanıcı arayüzünde girilen veriler yazım aşamasında tamamlanmamış olabilir.

Örneğin;

-
39.
39,
-12.

Bu değerler kullanıcı açısından geçerli giriş sürecinin bir parçasıdır.

Ancak hesaplama motoru yalnızca geçerli sayısal değerlerle çalışmalıdır.

UI modeli ile hesaplama modelinin aynı veri tipini kullanması;

- validation işlemlerini zorlaştırır,
- kullanıcı deneyimini bozar,
- hesaplama kodunda sürekli parse işlemi yapılmasına neden olur.

---

## Decision

UI katmanı ile Domain (hesaplama) katmanı farklı veri modelleri kullanacaktır.

UI modelleri string tabanlı olacaktır.

Domain modelleri gerçek mühendislik veri tiplerini kullanacaktır.

Dönüşüm Validation / Parser katmanında yapılacaktır.

---

## Mimari

TextInput

↓

Input Model (string)

↓

Validation

↓

Parser

↓

Domain Model (number)

↓

Calculation Engine

---

## Advantages

- Kullanıcı girişi kolaylaşır.
- Hesaplama motoru yalnızca doğrulanmış veri alır.
- Validation katmanı sadeleşir.
- Parser tek sorumluluk taşır.
- Domain modelleri temiz kalır.
- Test yazımı kolaylaşır.

---

## Disadvantages

- Aynı veri için iki model bulunacaktır.
- Parser katmanı gerektirir.

---

## Related ADR

ADR-001 Validation Architecture

---

## Notes

Bu karar tüm kullanıcı girişleri için geçerlidir.

Koordinatlar

Rüzgar

Cisim boyutları

Engeller

Arazi

vb. tüm giriş alanları aynı mimariyi kullanacaktır.