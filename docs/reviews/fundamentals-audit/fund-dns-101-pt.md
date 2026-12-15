## fund-dns-101
- locale: pt
- revision: 2
- correct: A,B
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: d129eb5b59be68656985c09be0f11c2d8dc4a497e3c7d741e9c92d499e9843f3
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Registro A de um endereço IPv4",
      "explanation": "Um registro A faz o mapeamento para IPv4."
    },
    {
      "id": "B",
      "text": "Registro AAAA de um endereço IPv6",
      "explanation": "Um registro AAAA faz o mapeamento para IPv6."
    },
    {
      "id": "C",
      "text": "Somente um registro MX do destino de entrega de e-mail",
      "explanation": "MX é usado para o destino de entrega de e-mail, não para um endereço Web."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "Permita o acesso a web.example.com por IPv4 e IPv6. Selecione duas combinações de registros necessárias.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tipos de registros DNS compatíveis com o Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "A e AAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
