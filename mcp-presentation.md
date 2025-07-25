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

# MCP ile Geliştirmede Yeni Çağ

**Kodunuzu 10 Kat Hızlandıran Model Context Protocol**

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

## Şu An Karşılaştığımız Ana Problem

<div class="two-column">

<div>

### Sorun: Dağınık Araçlar, Kayıp Zaman

- AI araçları projelerimizin **gerçek durumundan habersiz** çalışıyor
- Her yeni entegrasyon için **ayrı kurulum ve öğrenme** süreci yaşıyoruz  
- İnternetteki bilgiler **eski ve güvenilmez** olabiliyor
- Sürekli **copy-paste** ile manuel veri taşımacılığı yapıyoruz

</div>

<div>

### Çözüm: Tek Dil, Tüm Araçlar

- MCP sayesinde **tüm araçlar aynı standart** üzerinde konuşuyor
- AI'ya **canlı proje verilerine güvenli erişim** sağlıyoruz
- **Anlık ve güncel** bilgilerle çalışabiliyoruz
- Web için **HTTP** neyse, AI geliştirme için **MCP** de o

</div>
</div>

---

## MCP'yi Anlamanın En Kolay Yolu

<div class="highlight-box">
  <h3>90'lar Hatırlayalım: Web Öncesi Dönem</h3>
  <p>REST API'lar yokken her servis kendi özel protokolüyle çalışıyordu. REST geldi, bu kargaşayı bitirdi ve bugünkü modern web'i doğdu.</p>
</div>

<div class="highlight-box">
  <h3>Bugün AI Dünyası da Aynı Noktada</h3>
  <p>Her AI aracı kendi kurallarıyla çalışıyor. MCP bu dağınıklığı bitiriyor. Figma'dan GitHub'a, dokümanlardan veritabanına kadar her şey tek dille konuşuyor. <strong>MCP, AI geliştirmenin standart protokolü.</strong></p>
</div>

---

<!-- _class: lead -->

# MCP'nin Teknik Altyapısı: Motor Nasıl Çalışır?

---

## MCP'nin Protokol Mimarisi: JSON-RPC 2.0 Temeli

<div class="two-column">

<div>

### Temel Protokol Katmanı

- **JSON-RPC 2.0 Standardı**: Tüm mesajlaşma evrensel protokol üzerinde
- **3 Mesaj Tipi**: Request, Response, Notification
- **Stateful Bağlantılar**: Session yönetimi ve süreklilik
- **İki Yönlü İletişim**: Client ↔ Server tam dupleks

</div>

<div>

### Transport Katmanları (2025)

- **Streamable HTTP**: POST + SSE hibrit yaklaşım
- **STDIO**: Process-based yerel sunucular
- **WebSocket**: Gerçek zamanlı uygulamalar (topluluk)
- **HTTP**: Geleneksel REST benzeri entegrasyonlar

</div>

</div>

<div class="highlight-box">
  <h3>💡 Teknik İçgörü</h3>
  <p>MCP, REST API mantığını JSON-RPC verimliliği ile birleştirerek, yapay zeka için optimize edilmiş bir protokol yaratır.</p>
</div>

---

## MCP İsteği Nasıl İşlenir? (1/2)

### 1. Bağlantı ve Karşılama

<div class="two-column">

<div>

**İlk Adım: Handshake**

```json
{
  "jsonrpc": "2.0",
  "method": "initialize", 
  "params": {
    "protocolVersion": "2025-06-18",
    "capabilities": ["tools", "resources"]
  }
}
```

</div>

<div>

**Karşılık: Yeteneklerin Tanıtılması**

```json
{
  "jsonrpc": "2.0",
  "result": {
    "capabilities": {
      "tools": {...},
      "resources": {...}
    }
  }
}
```

</div>

</div>

---

## MCP İsteği Nasıl İşlenir? (2/2)

### 2. Araç Keşfi ve Kullanımı

<div class="two-column">

<div>

**Mevcut Araçları Listele**

```json
{
  "method": "tools/list",
  "result": {
    "tools": [
      {"name": "search_docs"},
      {"name": "analyze_code"}
    ]
  }
}
```

</div>

<div>

**Aracı Çalıştır**

```json
{
  "method": "tools/call",
  "params": {
    "name": "search_docs",
    "arguments": {"query": "React hooks"}
  }
}
```

</div>

</div>

---

## Transport Katmanları Derinlemesine: HTTP + SSE Hibrit Model

<div class="two-column">

<div>

### Streamable HTTP (2025 Standart)

```http
POST /mcp
Content-Type: application/json
Accept: application/json, text/event-stream

{
  "jsonrpc": "2.0",
  "method": "tools/call",
  "params": {...}
}
```

**Server Yanıtı:**

- **Tek Cevap:** `Content-Type: application/json`
- **Streaming:** `Content-Type: text/event-stream`

</div>

<div>

### Server-Sent Events (SSE) Akışı

```
data: {"jsonrpc": "2.0", "method": "progress", 
       "params": {"progress": 0.3}}

data: {"jsonrpc": "2.0", "method": "progress",
       "params": {"progress": 0.7}}

data: {"jsonrpc": "2.0", "id": "123",
       "result": {"content": "..."}}
```

**Avantajları:**

- Stateless sunucu desteği
- Kesintiye dayanıklılık
- Bulut altyapısı uyumluluğu

</div>

</div>

---

## Session Yönetimi: Bağlantıyı Canlı Tutar

### Session Nasıl Çalışır?

```http
POST /mcp
Mcp-Session-Id: uuid-1234-5678
MCP-Protocol-Version: 2025-06-18
Authorization: Bearer <token>
```

**Session Yaşam Döngüsü:**

1. **Başlangıç** → Session ID alır  
2. **Devam** → Her istekte Session ID gönderir
3. **Yönetim** → Server durumu takip eder
4. **Bitiş** → Timeout veya manuel kapatma

---

## Güvenlik: Enterprise Seviye Koruma

### Çok Katmanlı Güvenlik Sistemi

<div class="two-column">

<div>

#### Transport Güvenliği

- **HTTPS + OAuth 2.0**
- **Session tabanlı yetkilendirme**
- **Origin validation + CORS**

</div>

<div>

#### Veri Güvenliği  

- **Granular izin kontrolü**
- **Sıfır güven modeli**
- **Dinamik yetki yönetimi**

</div>

</div>

### Örnek Yetki Yapısı

```json
{
  "tools": {"required": ["file:read", "db:query"]},
  "resources": {"scopes": ["user:*", "project:123"]}
}
```

---

## Gerçek Hayat Örneği: "React Optimizasyonu Yap"

### MCP Motor Nasıl Çalışıyor? (1/2)

<div class="two-column">

<div>

#### 1. İsteği Anlama (50ms)

```
Cursor AI
↓
"React" + "performans" 
→ Context7 gerekli
→ Dosya sistemi gerekli
```

</div>

<div>

#### 2. Paralel Çalışma (200ms)  

```
Eş Zamanlı İstekler:
├── Context7: React dokümanları
├── Dosya Sistemi: kod analizi
└── GitHub: en iyi pratikler
```

</div>

</div>

---

## Gerçek Hayat Örneği: "React Optimizasyonu Yap"

### MCP Motor Nasıl Çalışıyor? (2/2)

#### 3. Sonuçları Birleştirme (300ms)

```
Bilgi Sentezi:
✓ Güncel React patterns (Context7'den)
✓ Mevcut kod yapısı (Dosya sisteminden)  
✓ Optimize edilebilir alanlar (GitHub'dan)
→ Özelleştirilmiş çözüm üretimi
```

### ⚡ Gerçek Dünya Başarı Hikayeleri

- **Raygun:** Problem çözüm süresi %40 azaldı
- **Block:** 12,000+ günlük araç çağrısı, 200ms altı gecikme  
- **Apollo:** 500+ eş zamanlı satış süreci yönetimi

---

## Neden REST'ten Daha İyi? (1/2)

### Geleneksel REST API Yaklaşımı

```http
POST /api/analyze
{"file": "dataset.csv", "operation": "analysis"}

→ HTTP 202 Accepted  
→ Sürekli polling: GET /status/123
→ Ayrı endpoint'ler
→ Anlık geri bildirim yok
```

**Ana Sorunlar:**

- 🚫 Çoklu istek-cevap döngüleri
- 🚫 Anlık geri bildirim eksikliği  
- 🚫 Kaynak yönetimi zorluğu

---

## Neden REST'ten Daha İyi? (2/2)

### MCP'nin Streamable HTTP Yaklaşımı

```http
POST /mcp
Accept: application/json, text/event-stream

→ SSE stream başlar
→ Anlık bildirimler
→ Ara sonuçlar
→ Nihai cevap
```

**Temel Avantajlar:**

- ✅ Tek bağlantı, çoklu cevap
- ✅ Anlık ilerleme takibi
- ✅ Durumsuz sunucu seçeneği  
- ✅ Altyapı uyumluluğu

---

## MCP Nasıl Çalışır?: Bir Geliştirici Senaryosu

### 1. Amaç: Modern bir "Yapılacaklar Listesi" uygulaması yapmak

Geliştirici, projeyi oluşturur ve Cursor'a amacını yazar:
<p class="quote">
"Modern React ve TypeScript kullanarak, erişilebilirlik standartlarına uygun, performanslı bir yapılacaklar listesi uygulaması oluşturmak istiyorum. State yönetimi için en güncel hook'ları kullan."
</p>

### 2. MCP'nin Devreye Girmesi (Teknik Detay)

Cursor, bu isteği anlar ve arkada **JSON-RPC 2.0 protokolü** ile MCP sunucularını tetikler:

**Paralel MCP İstekleri:**

- **Context7 MCP** → `tools/call` → `{"method": "search_docs", "query": "React 18 hooks best practices"}`
- **Figma MCP** → `resources/read` → `{"uri": "figma://design/todo-app/components"}`
- **File System MCP** → `tools/call` → `{"method": "create_project", "template": "react-ts"}`

### 3. Sonuç: Saniyeler İçinde Üretime Hazır Kod

Yapay zeka, **SSE stream** üzerinden aldığı bu güncel bilgilerle, projenin bağlamına tam olarak uyan, yüksek kaliteli kod üretir.

---

## MCP Size Neler Kazandırır?

<div class="two-column">

<div>

### 🚀 Hız: Saatlerce Zaman Kazanın

Manuel doküman okuma, araştırma yapma ve copy-paste işlemlerini unutun. Fikirden çalışan koda geçiş sürenizi **10 katına** çıkarın.

### ✅ Kalite: Güncel ve Doğru Kod

Framework'lerin en son sürümleri, kanıtlanmış güvenlik pratikleri ve proje standartlarınıza uygun kod. Teknik borç biriktirme derdine son.

</div>
<div>

### 💡 Odak: Yaratıcılık, Rutin İş Değil

Boilerplate kod yazmak, paket yönetimi, CSS ayarları gibi rutin işleri AI'ya bırakın. Enerjinizi **gerçek değer yaratacak** işlere harcayın.

### 🌐 Bütünlük: Tüm Araçlarınız Bir Arada

Figma, GitHub, Notion, veritabanınız... Hepsi tek bir akış içinde çalışsın. Araç değiştirme, context kaybetme derdi yok.

</div>
</div>

---

## MCP Ekosistemine Hızlı Bakış (2025)

<div class="two-column">

<div>

### 🔥 En Popüler MCP'ler

- **Context7** - Canlı dokümanlar
- **Figma** - Tasarımdan koda geçiş  
- **GitHub** - Kod repository yönetimi
- **Database** - SQL ve NoSQL entegrasyonu
- **Notion** - Proje dokümantasyonu

</div>

<div>

### 📊 Büyüme Metrikleri

- **300+** aktif MCP sunucusu
- **50+** günlük yeni kurulum  
- **400%** geliştirici topluluk büyümesi
- **70%** Fortune 500 adaptasyon hedefi (2026)

</div>

</div>

---

<!-- _class: demo-screen -->

# 🚀 Canlı Demo Zamanı

## Context7 ve Figma MCP ile Sıfırdan Proje

---

## 🚀 Canlı Demo: MCP Gücünü Gösterelim

<div class="two-column">

<div>

### 🎯 Demo Hedefi

Modern **React + TypeScript** todo uygulaması:

- ⚡ Context7 → Güncel dokümanlar
- 🎨 Figma → Tasarım sistemleri  
- 🔧 File System → Kod oluşturma
- **Süre: 8 dakika**

</div>

<div>

### 📊 Beklenen Sonuç

- ✅ Tamamen çalışan uygulama
- ✅ Modern React patterns
- ✅ Figma tasarım uyumluluğu
- ✅ Production-ready kod

**Geleneksel: 4-6 saat → MCP: 8 dakika!**

</div>

</div>

---

## Canlı Demo: MCP ile Hızlı Geliştirme

### 🎬 Demo Senaryosu (~15 dakika)

<div class="three-column" style="font-size: 0.9em;">

<div>

#### 1. Context7 MCP (~10dk)

**Prompt:**
"Context7 ile modern React todo uygulaması oluştur"

**Sonuç:**

- React 18+ patterns
- TypeScript interfaces
- Performance hooks
- Accessibility features

</div>

<div>

#### 2. Figma MCP (~5dk)  

**Prompt:**
"Figma tasarımını React koduna çevir"

**Sonuç:**

- CSS design tokens
- Responsive breakpoints
- Component library
- Tailwind integration

</div>

<div>

#### 3. Entegrasyon (~5dk)

**Final Assembly:**

- Bileşenleri birleştir
- State management
- Test çalıştır
- Production build

**🎉 Sonuç: Çalışan uygulama!**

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

## Hızlı Kurulum: MCP'yi 5 Dakikada Çalıştırın

### `~/.cursor/mcp.json` Dosyası Oluşturun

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

**Cursor'u yeniden başlatın → Hazırsınız!** 🚀

---

## MCP ile Neler Elde Ediyorsunuz?

<div class="two-column">

<div>

### ✅ Context7 Avantajları

- Güncel framework dokümanları
- En iyi pratik örnekleri  
- Canlı API referansları

</div>

<div>

### ✅ Figma MCP Avantajları

- Tasarım token'larını kod olarak
- Otomatik bileşen çevirisi
- Responsive breakpoint'ler

</div>

</div>

### 🎯 Sonuç: 5 Dakikada Kurulum, Ömür Boyu Verimlilik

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

## MCP'nin Geleceği: Yapay Zekanın Yeni Çağı

<div class="highlight-box">
<p style="text-align: center; font-size: 22px;">
<strong>Vizyon 2026:</strong> MCP = Yapay Zeka için İnternet Protokolü
</p>
</div>

<div class="three-column" style="font-size: 0.9em;">

<div>

### 🚀 2025 Hedefleri

- **Multi-modal MCP** (ses, görüntü)
- **WebAssembly desteği**  
- **Edge computing entegrasyonu**
- **Real-time collaborative AI**

</div>

<div>

### 🌍 Ekosistem Büyümesi

- **Fortune 500'ün %70'i** adaptasyon
- **MCP Registry** merkezi hub
- **Sertifikalı sunucular**
- **Enterprise security standards**

</div>

<div>

### 🔮 Uzun Vadeli Vizyon

- **Otonom agentic workflows**
- **Self-improving AI systems**
- **Cross-organizational data mesh**
- **AI infrastructure as code**

</div>

</div>

---

## MCP Adaptasyon Yol Haritası: Başlangıçtan Ölçeklemeye

<div class="two-column">

<div>

### 🚀 Hızlı Başlangıç (1 Hafta)

1. **Context7 + Figma kurulumu**
2. **İlk demo projeler**
3. **Takım geri bildirimleri**
4. **Kullanım kültürü oluşturma**

### 📈 Ölçekleme (1-3 Ay)

1. **Kurumsal MCP'ler** geliştirme
2. **CI/CD entegrasyonu**
3. **Performans metrikleri**
4. **ROI ölçümü ve raporlama**

</div>

<div>

### 💡 Başarı Kriterleri

- **%60 geliştirme hızı artışı** (ilk ay)
- **%40 kod kalitesi iyileşmesi**
- **%80 takım memnuniyeti**
- **%300 prototip hızı**

### 🎯 Hedef Sonuçlar

- Daha hızlı development cycle
- Yüksek kaliteli, tutarlı kod
- Takım üretkenliğinde artış
- Rekabetçi avantaj

</div>

</div>

---

<!-- _class: storyly-brand -->

## Teşekkürler

![width:120px](https://cdn.prod.website-files.com/6231812313e8660832a3a4d0/683ea17e00bed61cc8d1d0d4_storyly_logo_V1-01.svg)

### 📧 İletişim

**Arınç Elhan** - <arinc@appsamurai.com>  
GitHub: @elhanarinc | LinkedIn: Arınç Elhan

### 🔗 Faydalı Linkler

**Context7:** context7.com | **MCP Protokolü:** modelcontextprotocol.io  
**Bu Sunum:** github.com/elhanarinc/cursor-meetup
