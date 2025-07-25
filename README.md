# Cursor MCP ile Geliştirmede Yeni Çağ

*Ankara Cursor Meetup sunumu ve demo projeleri*

Bu repo, **MCP (Model Context Protocol)** teknolojisinin gücünü göstermek amacıyla hazırlanmış bir todo uygulaması demo setidir. Aynı projenin iki farklı versiyonu, farklı MCP yaklaşımlarıyla geliştirilmiştir.

## 🎯 Proje Amacı

Modern yazılım geliştirmede yapay zeka araçlarının etkin kullanımını göstermek ve **MCP protokolünün** geliştiricilere sunduğu avantajları somut örneklerle sergilemek. Bu demo ile geleneksel geliştirme süreci ile MCP destekli geliştirme arasındaki farkı deneyimleyebilirsiniz.

## 🤖 MCP Nedir?

**Model Context Protocol (MCP)**, yapay zeka uygulamalarının farklı veri kaynaklarıyla güvenli ve standart bir şekilde iletişim kurmasını sağlayan bir protokoldür. Web'in HTTP'si gibi, yapay zeka geliştirmenin standart iletişim dilidir.

### Temel Avantajları:
- 🔄 **Standart İletişim**: Tüm araçlar aynı protokol üzerinden konuşur
- ⚡ **Gerçek Zamanlı Veri**: Güncel ve canlı proje verilerine erişim
- 🛡️ **Güvenlik**: Kontrollü ve güvenli veri paylaşımı
- 🔌 **Kolay Entegrasyon**: Tek seferlik kurulum, sürekli fayda

## 📁 Proje Yapısı

```
├── 📋 mcp-presentation.md     # Sunumun tam metni (Marp formatında)
├── 📊 presentation.pdf        # Sunum PDF dosyası
├── 📝 context7-prompt.md      # Context7 MCP için kullanılan prompt
├── 🎨 figma-prompt.md         # Figma MCP için kullanılan prompt
├── 📁 todo-app-initial/       # Context7 MCP ile geliştirilmiş versiyon
└── 📁 todo-app-figma/         # Figma MCP ile tasarım entegrasyonu yapılmış versiyon
```

## 🚀 Demo Projeler

### 1. Context7 Versiyonu (`todo-app-initial/`)

**Context7 MCP** kullanılarak geliştirilmiş React + TypeScript todo uygulaması:

- ✅ React 18+ modern patterns (useReducer, useMemo, useCallback)
- ✅ TypeScript ile tip güvenliği
- ✅ Tailwind CSS ile responsive tasarım
- ✅ Context API ile state yönetimi
- ✅ Local storage ile veri kalıcılığı
- ✅ Accessibility uyumluluğu (ARIA labels, keyboard navigation)
- ✅ Performance optimizasyonları

### 2. Figma Entegrasyonu (`todo-app-figma/`)

**Figma MCP** ile tasarım sisteminden kod entegrasyonu yapılmış versiyon:

- 🎨 Figma tasarım sisteminden otomatik CSS değişkenleri
- 🎨 Design token'ların kodda kullanımı
- 🎨 Pixel-perfect tasarım uyumluluğu
- 🎨 Responsive breakpoint'ler
- 🎨 Icon ve görsel asset optimizasyonu
- 🎨 8px grid system uygulaması

**Kullanılan Figma Tasarımı:**
[Task List Demo UI Kit](https://www.figma.com/design/QglyDt3TEokVagvW9POMx5/Task_List_Demo_UI_Kit?t=5kGf0IaIdZw79ZYy-0)

## ⚙️ Kurulum ve Çalıştırma

### Önkoşullar
- Node.js (14.0 veya üzeri)
- npm veya yarn
- Cursor editör (MCP desteği için)

### Context7 Versiyonunu Çalıştırma

```bash
cd todo-app-initial
npm install
npm start
```

### Figma Versiyonunu Çalıştırma

```bash
cd todo-app-figma
npm install
npm start
```

Her iki versiyon da `http://localhost:3000` adresinde çalışacaktır.

### MCP Kurulumu (Cursor İçin)

`~/.cursor/mcp.json` dosyasını oluşturun:

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    },
    "figma-mcp": {
      "command": "npx", 
      "args": ["-y", "figma-developer-mcp", "--figma-api-key=YOUR_API_KEY", "--stdio"]
    }
  }
}
```

Cursor'u yeniden başlatın ve MCP'lerin çalıştığını kontrol edin.

## 🛠️ Kullanılan Teknolojiler

### Frontend
- **React 19+** - Modern hooks ve patterns
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

### MCP Araçları
- **Context7** - Güncel dokümanlar ve en iyi pratikler
- **Figma MCP** - Tasarım sistem entegrasyonu

### Geliştirme Araçları
- **Create React App** - Proje iskelet yapısı
- **Cursor** - AI destekli kod editörü
- **Marp** - Sunum oluşturma aracı

## 📊 Performans Karşılaştırması

| Geleneksel Yöntem | MCP Destekli Yöntem |
|-------------------|---------------------|
| ⏱️ 4-6 saat | ⚡ 15 dakika |
| 📚 Manuel doküman araştırması | 🤖 Otomatik güncel bilgi |
| 🎨 Manuel tasarım entegrasyonu | 🔄 Otomatik design-to-code |
| ❌ Tutarsız kod kalitesi | ✅ Standart kod kalitesi |
| 🐛 Manuel hata düzeltme | 🛡️ En iyi pratiklerle koruma |

## 🎤 Sunum Hakkında

Bu demo, **Ankara Cursor Meetup**'ındaki katılımcılara sunulmuştur. Sunumda:

- MCP protokolünün temelleri
- Context7 ve Figma MCP'lerinin kullanımı
- Canlı kod geliştirme demoları
- Geleneksel yöntemlerle karşılaştırma
- Gelecek vizyonu ve trendler

Sunum dosyaları repo içinde mevcuttur:
- `mcp-presentation.md` - Marp formatında sunum metni
- `presentation.pdf` - PDF versiyonu

## 💡 Öğrenilen Dersler

1. **MCP Kurulumu**: İlk kurulum 5 dakika, fayda ömür boyu
2. **Prompt Kalitesi**: Net ve spesifik prompt'lar daha iyi sonuç verir
3. **Araç Kombinasyonu**: Farklı MCP'leri birlikte kullanmak güçlü
4. **İteratif Geliştirme**: Adım adım ilerlemek daha etkili
5. **Doğrulama**: AI çıktısını her zaman gözden geçirmek gerekli

## 🤝 Katkıda Bulunma

Bu repo eğitim amaçlıdır. Önerilerinizi ve geliştirmelerinizi şu şekillerde paylaşabilirsiniz:

1. Issue açın
2. Pull request gönderin
3. Yeni MCP demoları önerin
4. Dokümanları geliştirin

## 📜 Lisans

Bu proje MIT lisansı altında açık kaynak olarak sunulmuştur. Detaylar için `LICENSE` dosyasına bakın.

## 📞 İletişim

**Arınç Elhan**  
📧 arinc@appsamurai.com  
🐙 GitHub: [@elhanarinc](https://github.com/elhanarinc)  
💼 LinkedIn: Arınç Elhan  

**Storyly** - Backend & DevOps Takım Lideri

## 🔗 Faydalı Linkler

- [Context7](https://context7.com) - Güncel dokümanlar MCP'si
- [MCP Protokolü](https://modelcontextprotocol.io) - Resmi dokümanlar
- [Cursor](https://cursor.so) - AI destekli kod editörü
- [Figma Developer MCP](https://github.com/modelcontextprotocol/servers/tree/main/src/figma) - Figma entegrasyon aracı

---

*Bu proje, yapay zeka destekli geliştirme araçlarının geleceğini bugünden deneyimlemenizi sağlar. MCP teknolojisi ile geliştirme hızınızı katlamanın ve kod kalitenizi artırmanın yollarını keşfedin.* 