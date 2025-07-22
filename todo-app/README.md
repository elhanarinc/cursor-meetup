# Task List Demo - Modern Todo App

Figma tasarımından React bileşenlerine dönüştürülmüş modern, performanslı ve erişilebilir bir görev yöneticisi uygulaması.

## 🎨 Tasarım

Bu uygulama [Figma Task List Demo UI Kit](https://www.figma.com/design/QglyDt3TEokVagvW9POMx5/Task_List_Demo_UI_Kit) tasarımından esinlenerek geliştirilmiştir.

## ✨ Özellikler

- ✅ **Modern UI**: Figma tasarımına sadık kalınarak oluşturulmuş
- 🎨 **Tailwind CSS**: Utility-first CSS framework
- ⚡ **Performance**: useMemo ve useCallback ile optimize edilmiş
- ♿ **Accessibility**: ARIA etiketleri ve screen reader desteği
- 📱 **Responsive**: Mobil ve desktop uyumlu
- 🔧 **TypeScript**: Tam tip güvenliği
- 🎯 **Context API**: Merkezi state yönetimi

## 🎨 Renk Paleti

- **Primary**: #9333EA (Mor)
- **Secondary**: #EC4899 (Pembe)
- **Accent**: #EAB308 (Sarı), #F97316 (Turuncu)
- **Gray Tones**: #F3F4F6 ile #111827 arası

## 🛠️ Teknoloji Stack

- **React 19** - Modern React hooks ile
- **TypeScript** - Tip güvenliği için
- **Tailwind CSS** - Utility-first styling
- **Context API** - State management
- **Vite/CRA** - Geliştirme ortamı

## 🚀 Kurulum ve Çalıştırma

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm start

# Production build oluştur
npm run build

# Testleri çalıştır
npm test
```

## 📂 Proje Yapısı

```
src/
├── components/          # React bileşenleri
│   ├── AddTodo.tsx     # Görev ekleme
│   ├── TodoItem.tsx    # Tekil görev item
│   ├── TodoList.tsx    # Görev listesi
│   └── TodoFilters.tsx # Filtreleme ve istatistikler
├── context/            # Context API
│   └── TodoContext.tsx # Todo state yönetimi
├── types/              # TypeScript türleri
│   └── todo.ts         # Todo interface'leri
├── App.tsx             # Ana uygulama
├── index.tsx           # Giriş noktası
└── index.css           # Tailwind CSS ve global stiller
```

## 🎯 Özellik Detayları

### Performance Optimizasyonları
- `useMemo` ile filtrelenmiş liste cache'leme
- `useCallback` ile event handler memoization
- `React.memo` ile gereksiz re-renderları önleme
- Context value memoization

### Accessibility (A11y)
- **Screen reader** desteği
- **ARIA labels** ve **landmarks**
- **Keyboard navigation**
- **Focus management**
- **Live regions** için dynamic announcements

### Responsive Design
- **Mobile-first** yaklaşım
- **Flexible layouts** ile tüm ekran boyutları
- **Touch-friendly** butonlar ve etkileşimler

## 🎨 Tasarım Sistemi

### Typography
- **Font**: Roboto (Google Fonts)
- **Sizes**: 14px - 24px arası
- **Weights**: 300, 400, 500, 700

### Components
- **Cards**: Rounded corners (8px) ve soft shadows
- **Buttons**: Primary (mor), Secondary (gri) ve Danger (kırmızı)
- **Inputs**: Border radius ve focus states
- **Checkboxes**: Custom styled ile checkmark icon

### Layout
- **Container**: Max-width 5xl (1024px)
- **Spacing**: Tailwind spacing scale (4px multipliers)
- **Grid**: Flexbox ve CSS Grid kombinasyonu

## 🧪 Test Etme

Uygulama şu özellikleri test etmek için kullanılabilir:

1. **Görev Ekleme**: Input field ve "Add Task" butonu
2. **Görev Tamamlama**: Checkbox ile toggle
3. **Görev Silme**: Hover'da görünen delete butonu
4. **Filtreleme**: Tümü, Aktif, Tamamlanan
5. **İstatistikler**: Gerçek zamanlı görev sayaçları
6. **Responsive**: Farklı ekran boyutlarında test

## 📱 Mobil Uyumluluk

- **Touch targets**: Minimum 44px boyutunda
- **Responsive breakpoints**: sm (640px), md (768px), lg (1024px)
- **Stack layout**: Mobilde dikey düzenleme
- **Optimized spacing**: Mobil için uygun boşluklar

## 🌐 Browser Desteği

- Chrome 90+
- Firefox 90+
- Safari 14+
- Edge 90+

## 📄 Lisans

Bu proje eğitim amaçlı geliştirilmiştir.

---

**Task List Demo** - Figma'dan React'a modern UI/UX geliştirme örneği
