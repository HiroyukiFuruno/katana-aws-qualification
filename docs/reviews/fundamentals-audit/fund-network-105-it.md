## fund-network-105
- locale: it
- revision: 2
- correct: A,B
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 361416902abeff62d88165126fc2d73147b3e21b3019dc540d34be8d48c5a39f
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Se orders.example è incluso nel SAN (nome alternativo del soggetto) del certificato.",
      "explanation": "Corretto. Verifica che il nome della connessione corrisponda al nome del certificato."
    },
    {
      "id": "B",
      "text": "Il periodo di validità del certificato e la catena di attendibilità",
      "explanation": "Corretto. Queste sono condizioni per la convalida TLS."
    },
    {
      "id": "C",
      "text": "Solo il corpo dell’HTTP 404",
      "explanation": "Poiché TLS non è stato completato, il corpo HTTP non è utile per la diagnosi."
    },
    {
      "id": "D",
      "text": "Solo il formato della risposta JSON dell’applicazione",
      "explanation": "Questo non rientra nella convalida preliminare del certificato TLS."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "Un addetto alle operazioni riferisce che, quando si connette a orders.example nella pagina degli ordini, il browser visualizza un errore che indica che il nome del certificato non corrisponde. Non è stata ricevuta alcuna risposta HTTP. Seleziona due elementi da verificare durante la convalida del certificato TLS.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida per l’utente di AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Convalida del certificato",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
