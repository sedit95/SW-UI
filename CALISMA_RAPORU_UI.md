# UI İçin Çalışma Özeti

Frontend tarafında React 18, TypeScript ve Material-UI kullanılarak tek sayfa mimarisine uygun, operasyonel kullanımı kolay, responsive ve kullanıcı dostu bir depo yönetim ekranı geliştirilmiştir. Bu ekran; üst seviye dashboard özet kartları, arama ve filtreleme alanı, server-side pagination destekli ürün listesi, ürün ekleme/düzenleme modalları, silme onay modalı ve satır bazlı stok giriş/çıkış modalları ile birlikte tasarlanmıştır. UI geliştirilirken sadece görsel bir ekran üretmek değil, kullanıcı davranışına göre optimize edilmiş, veri ile senkron çalışan ve backend servisleriyle tutarlı bir akış oluşturmak hedeflenmiştir. Bu nedenle servis katmanı, mapper yapıları, API tipleri ve UI modelleri ayrıştırılmış; backend’den gelen veriler kontrollü şekilde işlenmiş ve responsive tasarım anlayışı tüm ana ekran ve modallarda korunmuştur. Özellikle tek sayfalı kullanım, aksiyonların doğrudan tablo satırları üzerinden verilmesi ve özet kartlar ile operasyonel görünürlüğün artırılması, kullanıcı deneyimi açısından bilinçli mimari kararlar olarak uygulanmıştır.

# Kullanılan teknolojiler ve versiyonları

React 18
TypeScript
Material-UI (MUI)
Axios
Responsive component bazlı yapı
Vite tabanlı frontend geliştirme yaklaşımı

# Karşılaşılan sorunlar ve çözüm yolları

Backend response formatı ile frontend model yapısı arasındaki casing uyumsuzluğu
Backend tarafındaki response alanları ile frontend tarafındaki kullanım beklentileri arasında PascalCase / camelCase farkından kaynaklı veri erişim sorunları oluştu. Bu durum, API tipleri ile UI model tiplerinin ayrıştırılması ve mapper katmanı kullanılmasıyla çözüldü. Böylece frontend daha kontrollü ve sürdürülebilir hale geldi.
MUI + TypeScript tip uyumsuzlukları ve responsive prop kullanımlarındaki sürtünmeler
Özellikle bazı layout prop’larında ve form alanlarında MUI ile TypeScript arasında tip uyarıları alındı. Bu sorunlar, sx tabanlı stil yaklaşımı ve daha kontrollü component kullanımı ile giderildi. Sonuç olarak hem responsive davranış korundu hem de tip sistemine daha uyumlu bir arayüz elde edildi.
Modal state senkronizasyonu ve düzenleme modunda form başlangıç verisinin yönetimi
Ürün düzenleme modalında state senkronizasyonunu klasik effect yaklaşımıyla yönetmek yerine, daha kontrollü yeniden oluşturma mantığı tercih edildi. Böylece formun create/edit modları arasında daha stabil davranması sağlandı ve kullanıcı deneyimi daha öngörülebilir hale getirildi.

# Mimari kararlar ve nedenleri

Tek sayfa ekran yaklaşımı seçildi çünkü işverenin beklentisi doğrultusunda depo operasyonlarının tek merkezden yönetilmesi hedeflendi.
Service + mapper + model ayrımı uygulandı çünkü frontend’i yalnızca görsel katman olarak değil, veri akışını kontrollü yöneten bir yapı olarak ele almak uzun vadede daha sağlıklıdır.
MUI tercih edildi çünkü hızlı prototipleme, responsive bileşen desteği ve kurumsal görünüme yakın tasarım üretme açısından verimli bir altyapı sundu.
Satır bazlı stok giriş/çıkış aksiyonları kullanıldı çünkü üst seviye belirsiz işlem akışı yerine, doğrudan ilgili ürün üzerinde işlem yapılması kullanıcı deneyimini güçlendirdi.
Dashboard özet kartları eklendi çünkü operasyonel görünürlük, sadece tablo listesiyle değil, üst seviyeden metrik takibi ile çok daha etkili hale gelir.
Responsive öncelikli yaklaşım benimsendi çünkü ekranın farklı çözünürlüklerde bozulmadan çalışması kullanıcı deneyiminin temel parçasıdır.

# Yapay zeka hangi aşamalarda kullanıldı

Bileşen yapılarının hızlı iskeletlenmesi ve ekran parçalarının bölünmesinde destek amaçlı kullanıldı.
API tipleri, mapper yapıları ve servis katmanı kurgusunun hızlandırılmasında yardımcı oldu.
MUI tabanlı responsive düzenlerin daha hızlı revize edilmesi ve varyasyonların denenmesinde kullanıldı.

# Geliştirilebilir 5 madde

Kategori, depo ve lokasyon gibi seçim alanları için dinamik lookup servisleri eklenebilir.
Ortak form validasyonları react-hook-form ve zod benzeri yapılarla daha sistematik hale getirilebilir.
Snackbar yerine daha gelişmiş bir notification sistemi kurulabilir.
Tabloya kolon bazlı filtreleme, sıralama ve görünürlük yönetimi eklenebilir.
Tema yapısı genişletilerek koyu tema, marka renkleri ve daha gelişmiş tasarım token’ları tanımlanabilir.

-------------------------------------------------------------------------------------------------------------------------------

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
