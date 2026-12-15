## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: d808be075e7842881a7a5bccd1c5a05547ebb9bc645fe7738ee9035091f2e6a6
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS gestisce il canale di comunicazione, mentre HTTP gestisce la semantica dell'applicazione",
  "prompt": "L’utente apre /products/42 su un sito di prodotti. La connessione TLS viene stabilita e il server web restituisce HTTP 404. Dove dovrebbe cercare per primo l’operatore?",
  "choices": [
    {
      "id": "A",
      "text": "Il routing per /products/42 e l’esistenza della pagina del prodotto richiesto.",
      "explanation": "HTTP 404 è il risultato di una risposta del server a una richiesta HTTP. Verificare l’assegnazione del percorso richiesto e la pagina del prodotto."
    },
    {
      "id": "B",
      "text": "La scadenza e l’autorità emittente del certificato TLS.",
      "explanation": "TLS è stato stabilito, quindi non è il primo elemento da verificare per questo HTTP 404."
    },
    {
      "id": "C",
      "text": "Se il browser non è riuscito a risolvere il nome DNS.",
      "explanation": "Il server che restituisce la risposta HTTP è stato raggiunto. Un errore di risoluzione non è la prima ipotesi."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guida per l'utente di AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
