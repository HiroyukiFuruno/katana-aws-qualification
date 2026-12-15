## fund-network-106
- locale: it
- revision: 2
- correct: B
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 545f8d4eb43c1a59d6c35b9862da968798e8d113521614e311a9b41469bd74e9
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
      "text": "Verificare il routing HTTP dell’applicazione o del proxy inverso",
      "explanation": "404 è un elemento da esaminare quando si cercano risorse a livello HTTP."
    },
    {
      "id": "B",
      "text": "Concludere che la disabilitazione di TLS garantirà che la risorsa HTTP venga trovata",
      "explanation": "Corretto. La disabilitazione di TLS non correggerà il percorso o il routing HTTP."
    },
    {
      "id": "C",
      "text": "Registrare il percorso richiesto e il metodo HTTP",
      "explanation": "Questo consente di fissare le condizioni di riproduzione sul lato HTTP."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "Un addetto alle operazioni sta analizzando un’API per gli ordini. L’handshake TLS è terminato correttamente e GET /orders restituisce HTTP 404. Seleziona una valutazione errata durante l’analisi della causa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guida per l’utente di AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Responsabilità di HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
