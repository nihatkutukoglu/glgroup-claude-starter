# GL Group · Claude Code başlangıç reposu

Bu repo mevcut Next.js uygulamasını, 90 ürün kaydını, üç dili ve teklif akışını içerir. Claude Code için revizyon metni kök dizindeki [claude - prompt 1.md](./claude%20-%20prompt%201.md) dosyasında.

## Revizyonu başlat

Node.js 22 veya üzeri ve Claude Code kurulu bir bilgisayarda terminalden çalıştırın.

```sh
git clone https://github.com/nihatkutukoglu/glgroup-claude-starter.git
cd glgroup-claude-starter
claude
```

Claude Code’a şu mesajı yazın.

> Klasördeki promptu uygula.

`CLAUDE.md`, Claude’u revizyon dosyasına yönlendirir. GitHub’da repoyu görüntülemek dosyaları incelemek için yeterlidir. Claude Code’a kodu düzenleme alanı vermek için yerel kopyayı açın.

## Yerel önizleme

```sh
npm ci
npm run dev
```

[Yerel siteyi aç](http://localhost:3000/tr). Varsayılan ortam demo modudur ve form sentetik talepler için referans üretir.

Bu çalışma kopyasında özgün logolar ve fotoğraflar için yer tutucular görünür. Açık yayın izni verilen dosyaları daha sonra `src/content/site.ts` ve `src/content/products.json` içindeki yolları izleyerek `public/brand/`, `public/media/` ve gerekirse `public/documents/` altına ekleyebilirsiniz. Uygulama yerel dosya mevcut olduğunda görselleri gösterir.
