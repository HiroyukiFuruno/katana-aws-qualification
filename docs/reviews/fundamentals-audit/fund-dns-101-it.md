## fund-dns-101
- locale: it
- revision: 2
- correct: A,B
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: f620e088f74ace70bf8db5568d29882d91ebdae977751c0e684e87e9102fcb42
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもA/AAAA/CNAME等の値・用途を公式定義に沿って選ぶ。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Un record A per un indirizzo IPv4",
      "explanation": "Un record A esegue il mapping a IPv4."
    },
    {
      "id": "B",
      "text": "Un record AAAA per un indirizzo IPv6",
      "explanation": "Un record AAAA esegue il mapping a IPv6."
    },
    {
      "id": "C",
      "text": "Solo un record MX per la destinazione di consegna della posta",
      "explanation": "MX indica una destinazione di consegna della posta, non un indirizzo Web."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "Rendi web.example.com raggiungibile tramite IPv4 e IPv6. Seleziona due combinazioni di record necessarie.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tipi di record DNS supportati da Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "A e AAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
