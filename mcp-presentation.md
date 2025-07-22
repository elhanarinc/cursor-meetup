---
marp: true
html: true
theme: default
class: lead
paginate: true
backgroundColor: #fff
---

<style>
:root {
  --storyly-main: #6366f1;
  --storyly-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  --text-main: #1e293b;
  --text-light: #475569;
  --bg-light: #f8fafc;
  --border-color: #e2e8f0;
}
.storyly-brand {
  background: var(--storyly-gradient);
  color: white;
}
.demo-screen {
  background: #1e293b;
  color: #e2e8f0;
}
.highlight-box {
  background: var(--bg-light);
  border-left: 5px solid var(--storyly-main);
  padding: 1.2rem;
  margin: 1.2rem 0;
  border-radius: 0 8px 8px 0;
}
h1, h2, h3 { font-weight: 700; color: var(--text-main); }
h4, h5, h6 { font-weight: 600; color: var(--text-main); }
p, li {
  font-size: 20px;
  color: var(--text-light);
  line-height: 1.6;
}
pre {
  white-space: pre-wrap;
  word-wrap: break-word;
  overflow-x: auto;
  font-size: 15px;
  line-height: 1.5;
  margin: 1rem 0;
  background-color: #f1f5f9;
  padding: 1rem;
  border-radius: 8px;
}
code {
  font-size: 15px;
  word-wrap: break-word;
  background-color: rgba(99, 102, 241, 0.1);
  color: var(--storyly-main);
  padding: 0.2em 0.4em;
  border-radius: 4px;
}
pre code {
  background-color: transparent;
  padding: 0;
  color: var(--text-light);
}
table {
  font-size: 18px;
  width: 100%;
}
.two-column {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
}
.three-column {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 2rem;
}
.quote {
  font-size: 18px;
  border-left: 3px solid var(--border-color);
  padding-left: 1rem;
  color: var(--text-light);
}
</style>

<!-- _class: storyly-brand -->

# MCP: Yapay Zeka ile Geliştirmenin Geleceği

**Model-Context Protocol ile Projelerinizi Işın Hızına Taşıyın**

*Ankara Cursor Meetup - Temmuz 2025*

---

## Kendimi Tanıtayım

<div style="font-size: 0.8em; line-height: 1.4;">

![right width:100px](https://cdn.prod.website-files.com/6231812313e8660832a3a4d0/683ea17e00bed61cc8d1d0d4_storyly_logo_V1-01.svg)

#### Arınç Elhan
- **ODTÜ Bilgisayar Mühendisliği** (2015)
- **Backend & DevOps Takım Lideri** @ Storyly
- **10+ yıl** bulut altyapıları ve backend sistemleri deneyimi
- **Teknolojiler:** Python, Go, Docker, Node.js, Kubernetes, AWS

</div>

---

## Gündem

- ✅ **MCP Nedir?** Neden bir devrim niteliğinde?
- ✅ **Cursor & MCP:** Verimlilik nasıl en üste çıkar?
- ✅ **2 Canlı Demo**: Context7 ve Figma ile sıfırdan proje
- ✅ **Gelecek Vizyonu:** Bizi neler bekliyor?

---

## Storyly: Kısa Bir Bakış

<div class="two-column" style="font-size: 0.8em; line-height: 1.3;">

<div>

#### Ürünümüz
- **İnteraktif Hikayeler**: Mobil ve web için zengin deneyimler
- **E-ticaret Odaklı Çözümler**: %64'e varan dönüşüm artışı
- **AI Destekli Kişiselleştirme**: Kullanıcı davranış analizi
- **30+ Platform Desteği**: Güçlü geliştirici API'ları

</div>

<div>

#### Küresel Etkimiz
- **400'den fazla** global marka
- **Aylık 1 milyardan fazla** hikaye gösterimi
- **Sephora, Stradivarius, Migros, Koçtaş** gibi liderlerle iş ortaklığı
- **60'tan fazla ülkede** aktif kullanım

</div>

</div>

---

<!-- _class: lead -->

# MCP Nedir ve Neden Bu Kadar Önemli?

---

## Çözülmesi Gereken Temel Sorun

<div class="two-column">

<div>

### Problem: Araçlar Arasındaki Duvarlar
- Yapay zeka araçları, projemizin **gerçek bağlamından kopuk** çalışır.
- Her uygulama için **ayrı ve zahmetli** entegrasyonlar gerekir.
- İnternetteki bilgi **güncelliğini yitirmiş** ve **güvenilmez** olabilir.
- Verileri ve kodları **sürekli manuel olarak** aktarmak zorunda kalırız.

</div>

<div>

### Çözüm: Evrensel Bir İletişim Dili
- MCP, tüm araçların **aynı dili konuşmasını** sağlar.
- Yapay zekaya **proje dosyalarına, dokümanlara ve tasarım araçlarına** güvenli erişim hakkı verir.
- **Gerçek zamanlı ve güncel** bilgiyle çalışır.
- Tıpkı web için **HTTP** ne anlama geliyorsa, yapay zeka destekli geliştirme için **MCP** de odur.

</div>
</div>

---

## MCP: Geliştiricinin Yeni Gücü

<div class="highlight-box">
  <h3>Analoji: Web Servisleri ve REST API</h3>
  <p>REST API'lar çıkmadan önce, her servis birbiriyle farklı ve karmaşık yöntemlerle konuşurdu. REST, bu karmaşayı bitirerek evrensel bir standart getirdi ve bugünün modern internetini mümkün kıldı.</p>
</div>

<div class="highlight-box">
  <h3>MCP'nin Rolü: AI Araçları için Evrensel Protokol</h3>
  <p>Bugün yapay zeka araçları da benzer bir karmaşa içinde. MCP, bu dağınıklığı ortadan kaldırır. Figma'dan koda, güncel dokümandan teste kadar tüm araçların AI ile tek ve güvenli bir dil üzerinden konuşmasını sağlar. <strong>MCP, geliştirmenin yeni işletim sistemidir.</strong></p>
</div>

---

## MCP Nasıl Çalışır?: Bir Geliştirici Senaryosu

### 1. Amaç: Modern bir "Yapılacaklar Listesi" uygulaması yapmak
Geliştirici, projeyi oluşturur ve Cursor'a amacını yazar:
<p class="quote">
"Modern React ve TypeScript kullanarak, erişilebilirlik standartlarına uygun, performanslı bir yapılacaklar listesi uygulaması oluşturmak istiyorum. State yönetimi için en güncel hook'ları kullan."
</p>

### 2. MCP'nin Devreye Girmesi
Cursor, bu isteği anlar ve MCP aracılığıyla ilgili araçları tetikler:
- **Context7 MCP:** En güncel React (v18+) ve TypeScript dokümanlarını tarar. `useReducer`, `useMemo` gibi hook'lar için en iyi pratikleri bulur.
- **Figma MCP:** Eğer bir tasarım varsa, renkleri, fontları ve bileşen yapısını analiz eder.

### 3. Sonuç: Saniyeler İçinde Üretime Hazır Kod
Yapay zeka, topladığı bu **güvenilir ve güncel** bilgilerle, projenin bağlamına tam olarak uyan, yüksek kaliteli ve test edilebilir kod üretir.

---

## Peki, Neden MCP Kullanmalısınız?

<div class="two-column">

<div>

### 🚀 Geliştirme Hızını Işınlayın
Manuel araştırma, deneme-yanılma ve doküman okuma saatlerini ortadan kaldırın. Fikirden üretime geçiş süresini **10 kata kadar** hızlandırın.

### ✅ Kod Kalitesini Garanti Altına Alın
Her zaman en güncel framework yapıları, en iyi güvenlik pratikleri ve projenizin standartlarına uygun kodlar yazın. "Teknik borcu" daha başlamadan bitirin.

</div>
<div>

### 💡 Yaratıcılığa Odaklanın, Rutinden Kurtulun
Boş proje oluşturmak, bağımlılıkları yönetmek, stil kodlarını yazmak gibi sıkıcı işleri yapay zekaya bırakın. Enerjinizi **gerçek problemleri çözmeye** ve inovasyona harcayın.

### 🌐 Evrensel Entegrasyon
Figma'dan Notion'a, GitHub'dan veritabanınıza kadar tüm araçlarınızı geliştirme sürecine dahil edin. Her şey birbiriyle konuşur, her şey senkronize çalışır.

</div>
</div>

---

## En Popüler MCP Sunucuları (Temmuz 2025)

<div class="three-column" style="font-size: 0.9em;">

<div>

### Geliştirme
- **Context7** - Canlı dokümanlar
- **GitHub MCP** - Kod ve repo yönetimi
- **Database MCP** - SQL optimizasyonu
- **AWS MCP** - Bulut yönetimi

</div>

<div>

### Tasarım & İçerik
- **Figma MCP** - Tasarımdan koda geçiş
- **Notion MCP** - Proje dokümantasyonu
- **Slack MCP** - Takım içi iletişim
- **Jira MCP** - Proje yönetimi

</div>

<div>

### Yapay Zeka & Otomasyon
- **OpenAI MCP** - GPT modelleri
- **Anthropic MCP** - Claude modelleri
- **Perplexity MCP** - AI destekli arama
- **Özel MCP'ler** - Kurumsal çözümler

</div>

</div>

<br>
<p style="text-align: center; font-size: 18px;">
<strong>300'den fazla topluluk aracı | Her gün 50'den fazla yeni kurulum</strong>
</p>

---

<!-- _class: demo-screen -->

# 🚀 Canlı Demo Zamanı!
## Context7 ve Figma MCP ile Sıfırdan Proje

---

## Demo Hedefi: Görev Listesi Uygulaması

<div class="two-column">

<div>

### Ne Yapacağız?
- Modern bir **React** uygulaması
- **TypeScript** ile tip güvenliği
- **Duyarlı (Responsive)** tasarım
- **Erişilebilirlik (Accessibility)** özellikleri
- **Üretime hazır (Production Ready)** kod

</div>

<div>

### Kullanacağımız Araçlar
1. **Context7 MCP** → Güncel React dokümanları
2. **Figma MCP** → Tasarımdan koda geçiş
3. **Cursor IDE** → AI destekli geliştirme
4. **Tahmini Süre: 15 dakika**

</div>

</div>

<div class="highlight-box">
  <p style="font-size: 18px;"><strong>Geleneksel Yöntemle: 4-6 saat | MCP Destekli Yöntemle: 15 dakika</strong></p>
</div>

---

## Demo 1: Context7 MCP - Proje Mimarisi

<div class="two-column">

<div>

### Proje Kurulumu (1 dakika)
```bash
# Modern bir React + TypeScript projesi başlat
npx create-react-app todo-app --template typescript
```

### Yapay Zekaya Verdiğimiz Talimat
<p class="quote">
"Context7 mcpsini kullan, araştır ve modern bir React ve TypeScript 'todo' uygulaması için temel yapıyı oluştur. Performans için `useMemo` ve `useCallback` gibi hook'ları kullan. Erişilebilirlik için ARIA etiketlerini ekle."
</p>

</div>

<div>

### Beklenen Çıktılar
- ✅ React 18+ standartlarında bileşen yapısı
- ✅ Tip güvenliği için TypeScript arayüzleri (`interface`)
- ✅ Performans odaklı hook'ların doğru kullanımı
- ✅ Erişilebilirlik için anlamlı ARIA etiketleri
- ✅ Modern ve esnek CSS yapısı

</div>

</div>

---

## Demo 2: Figma MCP - Tasarımdan Koda

<div class="two-column">

<div>

### Figma İçin Talimatımız
<p class="quote">
"Bu Figma tasarımını [FIGMA_LINK] bir React bileşenine dönüştür. Proje genelinde tutarlılık için Tailwind CSS kullan ve mobil uyumlu hale getir."
</p>

</div>

<div>

### Figma MCP'nin Sağladıkları
- 🎨 **Renk Paleti** (CSS değişkenleri olarak)
- 📐 **Hizalama ve Boşluklar** (Tutarlı `margin`/`padding`)
- 🎭 **Tipografi** (Font aileleri, boyutları)
- 📱 **Kırılım Noktaları** (Farklı cihazlar için `breakpoint`'ler)
- 🧩 **Hazır Bileşenler** (Modüler ve yeniden kullanılabilir JSX)

</div>

</div>

---

## Sonuçların Karşılaştırması

<div class="two-column" style="font-size: 0.9em;">

<div>

### Geleneksel Süreç (4-6 Saat)
```
⏱️ Toplam Süre: 4-6 saat
├── Araştırma (Google, Docs) (90 dk)
├── Tasarım Analizi (Figma) (30 dk)
├── Kodlama ve Hata Ayıklama (120 dk)
├── Yapılandırma (TypeScript) (45 dk)
└── Test ve Düzeltmeler (60 dk)

❌ Güncel olmayan kod örnekleri
❌ Tutarsız kod kalitesi
❌ Manuel işlemlerden kaynaklı hatalar
```

</div>

<div>

### MCP Destekli Süreç (15 Dakika)
```
⚡️ Toplam Süre: 15 dakika
├── Context7 → Güncel mimari (3 dk)
├── Figma MCP → Otomatik stil kodları (5 dk)
├── Yapay Zeka → Kod entegrasyonu (5 dk)
└── Gözden Geçirme ve Test (2 dk)

✅ Her zaman en güncel en iyi pratikler
✅ Tutarlı ve standartlara uygun kod
✅ Üretime (production) hazır çıktı
✅ %95'in üzerinde doğruluk oranı
```

</div>

</div>

---

## Kurulum (1/2): Context7 ile Dokümanlara Erişin

<div class="highlight-box">

### Adım 1: Context7 MCP Sunucusunu Kurun
Bu komut, geliştirme ortamınıza en güncel dokümanların ve en iyi pratiklerin gücünü getirir. Artık eski blog yazılarına veya StackOverflow cevaplarına ihtiyacınız kalmayacak.

**`~/.cursor/mcp.json` dosyanızı oluşturun veya düzenleyin:**
```json
// ~/.cursor/mcp.json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"]
    }
  }
}
```
</div>

---

## Kurulum (2/2): Figma ile Tasarımları Koda Çevirin

<div class="highlight-box">

### Adım 2: Figma MCP Sunucusunu Ekleyin
Bu entegrasyon, Figma tasarımlarınızı analiz edip koda dönüştürmenizi sağlar. Tasarım sisteminize ait renkleri, boşlukları ve bileşenleri otomatik olarak projenize aktarır.

**`~/.cursor/mcp.json` dosyanızı genişletin:**
```json
// ~/.cursor/mcp.json
{
  "mcpServers": {
    "context7": { ... }, // Önceki adımdaki gibi kalacak
    "figma-mcp": {
      "command": "npx",
      "args": ["-y", "figma-developer-mcp",
               "--figma-api-key=FIGMA_API_KEY_BURAYA", "--stdio"]
    }
  }
}
```
</div>
<p style="font-size: 16px;"><em>`FIGMA_API_KEY_BURAYA` kısmını kendi Figma anahtarınızla değiştirmeyi unutmayın.</em></p>

---

## Verimli Kullanım İçin Stratejiler

<div class="two-column">

<div>

### ✅ Yapılması Gerekenler
- **Net ve spesifik olun:** Ne istediğinizi tam olarak belirtin.
- **Bağlam sunun:** "React 18 ile..." gibi versiyon ve teknoloji bilgisi verin.
- **Araçları birleştirin:** "Figma'daki tasarıma göre Context7'deki en iyi pratiklerle kod yaz."
- **Adım adım ilerleyin:** Büyük bir işi parçalara bölerek isteyin.
- **Eleştirel düşünün:** Çıktıyı her zaman gözden geçirin ve iyileştirin.

</div>

<div>

### ❌ Kaçınılması Gerekenler
- **Körü körüne güvenmek:** AI'ı bir **yardımcı pilot** olarak görün, otopilot değil.
- **Aşırı bağımlı olmak:** Temel yeteneklerinizi ve problem çözme kaslarınızı zinde tutun.
- **Güvenliği göz ardı etmek:** Özellikle API anahtarları gibi hassas bilgileri koruyun.
- **Genel sorular sormak:** "Bana bir web sitesi yap" yerine, "Bana şu özelliklerde bir ana sayfa bileşeni yap" deyin.

</div>

</div>

---

## MCP'nin Geleceği: 2025 ve Ötesi

<div class="two-column">

<div>

### Bugün (Temmuz 2025)
- **Kurumsal adaptasyon** hız rekorları kırıyor.
- **300'den fazla aktif MCP sunucusu** ve büyüyen bir ekosistem var.
- **Tüm büyük IDE'ler** tarafından tam olarak destekleniyor.
- **Geliştirici topluluğu %400'den fazla** büyüdü.

</div>

<div>

### Yakın Gelecek (2025 ve sonrası)
- **Çoklu-modal MCP:** Sesli komutlar, video analizleri ve daha fazlası.
- **Endüstri standartlarının** tam olarak oturması.
- **Kurumsal ve özelleştirilmiş MCP'lerin** yaygınlaşması.
- **Otonom geliştirme iş akışları** ile tanışma.

</div>

</div>

<div class="highlight-box">
<p style="text-align: center; font-size: 20px;">
<strong>Vizyon:</strong> Statik Dokümanlardan → Dinamik Bağlama → Kendi Kendini İyileştiren Yapay Zekaya
</p>
</div>

---

## Takımınız İçin MCP'ye Geçiş Yol Haritası

<div class="three-column" style="font-size: 0.9em;">

<div>

### Faz 1: Keşif (1 Hafta)
- **Context7** kurulumu ve ilk denemeler.
- **Temel MCP komutlarını** öğrenme.
- **Bireysel kullanım** ve test süreçleri.
- **İlk geri bildirimlerin** toplanması.

</div>

<div>

### Faz 2: Adaptasyon (1 Ay)
- **Figma MCP** gibi yeni araçların entegrasyonu.
- **Takım içi iş akışları** oluşturma.
- **Ortak kullanım standartları** belirleme.
- **İç eğitimler** ve bilgi paylaşımı.

</div>

<div>

### Faz 3: Ölçekleme (3 Ay+)
- **Kuruma özel MCP'ler** geliştirme.
- **Kurumsal altyapıya** tam entegrasyon.
- **Verimlilik metrikleri** ve ROI analizi.
- **Tüm organizasyona** yayılım.

</div>

</div>

---

<!-- _class: storyly-brand -->

## Teşekkürler! 

![width:150px](https://cdn.prod.website-files.com/6231812313e8660832a3a4d0/683ea17e00bed61cc8d1d0d4_storyly_logo_V1-01.svg)

<div style="font-size: 0.7em; line-height: 1.5;">

### Sorularınız ve İletişim
- **E-posta**: arinc@appsamurai.com
- **GitHub**: @elhanarinc  
- **LinkedIn**: Arınç Elhan
- **Storyly Platform**: storyly.io

### Faydalı Bağlantılar
- 🔗 **Context7**: context7.com
- 🔗 **Figma MCP**: github.com/GLips/Figma-Context-MCP
- 🔗 **MCP Protokolü**: modelcontextprotocol.io
- 🔗 **Bu Sunum (GitHub)**: github.com/elhanarinc/cursor-meetup

</div>
