## fund-network-001
- locale: it
- revision: 3
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 270cd7b1ea2ed5f1392f47e5d2a9e45dd36559b256733c7a29333fa72cacae74
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Il punto di ingresso del servizio di destinazione sullo stesso indirizzo IP",
      "explanation": "Corretto. La porta e il protocollo distinguono il punto di ingresso del servizio."
    },
    {
      "id": "B",
      "text": "La destinazione nella rete raggiunta dal pacchetto",
      "explanation": "L'indirizzo IP viene usato per identificare la destinazione."
    },
    {
      "id": "C",
      "text": "Il periodo di validità del certificato TLS",
      "explanation": "La scadenza del certificato è oggetto della verifica TLS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "Un addetto alle operazioni sta verificando SSH e HTTPS sullo stesso indirizzo IP di una singola istanza EC2. Poiché il solo indirizzo IP non consente di distinguerli, seleziona un elemento che può essere distinto tramite il numero di porta.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regole dei gruppi di sicurezza Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Indirizzi IP e porte",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
